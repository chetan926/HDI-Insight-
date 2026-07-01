import os
import sys
import pickle
import json
import numpy as np

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

# Define model paths
MODELS_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "models")
ALL_METADATA_PATH = os.path.join(MODELS_DIR, "all_models_metadata.json")

# Cache models and metadata in memory
_models = {}
_all_metadata = None

def get_all_metadata():
    global _all_metadata
    if _all_metadata is None:
        if os.path.exists(ALL_METADATA_PATH):
            with open(ALL_METADATA_PATH, 'r') as f:
                _all_metadata = json.load(f)
        else:
            # Trigger trainer if metadata doesn't exist
            from trainer import train_and_save_model
            print("All models metadata not found. Training models first...")
            _, lr_meta = train_and_save_model()
            with open(ALL_METADATA_PATH, 'r') as f:
                _all_metadata = json.load(f)
    return _all_metadata

def get_model(model_type):
    global _models
    if model_type not in _models:
        # Map model type to pickle file name
        model_file = f"{model_type}.pkl"
        # Default to linear regression if not recognized
        if model_type not in ["linear_regression", "random_forest", "gradient_boosting", "neural_network"]:
            model_file = "linear_regression.pkl"
            
        model_path = os.path.join(MODELS_DIR, model_file)
        if not os.path.exists(model_path):
            from trainer import train_and_save_model
            print(f"Model pickle {model_path} not found. Training models first...")
            train_and_save_model()
            
        with open(model_path, 'rb') as f:
            _models[model_type] = pickle.load(f)
    return _models[model_type]

def make_prediction(life_expectancy, expected_schooling, mean_schooling, gni_per_capita, model_type="mathematical"):
    """
    Accepts 4 core socioeconomic parameters, model type, preprocesses them, and runs inference.
    Also calculates the official normalized UNDP indices (LEI, EI, II) to return.
    """
    # 1. Preprocess & clamp values to standard bounds (same as trainer / UNDP constraints)
    le_clamped = max(20, min(85, life_expectancy))
    eys_clamped = max(0, min(18, expected_schooling))
    mys_clamped = max(0, min(15, mean_schooling))
    gni_clamped = max(100, min(75000, gni_per_capita))
    
    # Calculate official UNDP indices (for comparison and React layout)
    life_expectancy_index = (le_clamped - 20) / (85 - 20)
    
    mysi = mys_clamped / 15
    eysi = eys_clamped / 18
    education_index = (mysi + eysi) / 2
    
    income_index = (np.log(gni_clamped) - np.log(100)) / (np.log(75000) - np.log(100))
    
    metadata_dict = get_all_metadata()
    
    if model_type == "mathematical":
        # Mathematical HDI is the geometric mean
        predicted_hdi = (life_expectancy_index * education_index * income_index) ** (1/3)
        predicted_hdi = max(0.0, min(1.0, predicted_hdi))
        
        meta = metadata_dict.get("mathematical", {})
        return {
            "hdi": round(predicted_hdi, 4),
            "life_expectancy_index": round(float(life_expectancy_index), 4),
            "education_index": round(float(education_index), 4),
            "income_index": round(float(income_index), 4),
            "confidence": meta.get("confidence", 99.8),
            "rmse": meta.get("rmse", 0.005),
            "mae": meta.get("mae", 0.003),
            "r2": meta.get("r2", 0.998),
            "model_name": meta.get("algorithm", "Official Mathematical Model")
        }
    
    # For machine learning inference
    # If the requested model type is "linear_regression" (e.g. baseline) or map from frontend
    # Note: frontend values are 'random_forest', 'gradient_boosting', 'neural_network'
    # If it is none of these, map it to 'linear_regression'
    ml_model_key = model_type
    if ml_model_key not in ["random_forest", "gradient_boosting", "neural_network"]:
        ml_model_key = "linear_regression"
        
    model = get_model(ml_model_key)
    
    # Log transform GNI for linear regression / ML model inputs
    log_gni = np.log(gni_clamped)
    
    # Features vector matching trainer order: [LE, EYS, MYS, log_GNI]
    features = np.array([[le_clamped, eys_clamped, mys_clamped, log_gni]])
    
    # Predict HDI
    predicted_hdi = float(model.predict(features)[0])
    
    # Clamp final predicted HDI to standard [0, 1]
    predicted_hdi = max(0.0, min(1.0, predicted_hdi))
    
    meta = metadata_dict.get(ml_model_key, metadata_dict.get("linear_regression", {}))
    
    return {
        "hdi": round(predicted_hdi, 4),
        "life_expectancy_index": round(float(life_expectancy_index), 4),
        "education_index": round(float(education_index), 4),
        "income_index": round(float(income_index), 4),
        "confidence": meta.get("confidence", 95.0),
        "rmse": meta.get("rmse", 0.0051),
        "mae": meta.get("mae", 0.0035),
        "r2": meta.get("r2", 0.9934),
        "model_name": meta.get("algorithm", "Linear Regression")
    }
