import os
import sys
import time
import json
import numpy as np
import pandas as pd
from flask import Flask, request, jsonify
from flask_cors import CORS

sys.path.append(os.path.join(os.path.dirname(__file__), "services"))
from preprocessing import load_clean_dataset, COL_COUNTRY, COL_HDI, COL_LE, COL_EYS, COL_MYS, COL_GNI
from predictor import make_prediction

app = Flask(__name__)
# Enable CORS for frontend development server
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Global database variables
df_dataset = None
model_metadata = None
predictions_run_counter = 0

def init_app_data():
    global df_dataset, model_metadata
    try:
        # Load preprocessed dataset
        df_dataset = load_clean_dataset()
        
        # Load model metadata JSON
        metadata_path = os.path.join(os.path.dirname(__file__), "models", "model_metadata.json")
        if os.path.exists(metadata_path):
            with open(metadata_path, 'r') as f:
                model_metadata = json.load(f)
        else:
            print("Model metadata.json not found. Triggering trainer...")
            from trainer import train_and_save_model
            _, model_metadata = train_and_save_model()
            
    except Exception as e:
        print(f"Error during app initialization: {e}")

# Run initialization
init_app_data()

# Helper to determine UNDP category
def get_hdi_category(hdi):
    if hdi >= 0.800:
        return "Very High"
    elif hdi >= 0.700:
        return "High"
    elif hdi >= 0.550:
        return "Medium"
    else:
        return "Low"

@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "healthy"}), 200

@app.route("/api/countries", methods=["GET"])
def get_countries():
    if df_dataset is None:
        return jsonify([]), 500
    # Return sorted country list
    countries_list = sorted(df_dataset[COL_COUNTRY].unique().tolist())
    return jsonify(countries_list), 200

@app.route("/api/predict", methods=["POST"])
def predict():
    global predictions_run_counter
    if not request.is_json:
        return jsonify({"error": "Content-type must be application/json"}), 400
        
    data = request.get_json()
    
    # Extract indicators
    life_expectancy = data.get("life_expectancy")
    expected_years_schooling = data.get("expected_years_schooling")
    mean_years_schooling = data.get("mean_years_schooling")
    gni_per_capita = data.get("gni_per_capita")
    model_type = data.get("model", "mathematical")
    
    # Validation
    if None in (life_expectancy, expected_years_schooling, mean_years_schooling, gni_per_capita):
        return jsonify({"error": "Missing indicator parameters in request payload."}), 400
        
    try:
        start_time = time.perf_counter()
        
        # Execute prediction
        pred_res = make_prediction(
            life_expectancy=float(life_expectancy),
            expected_schooling=float(expected_years_schooling),
            mean_schooling=float(mean_years_schooling),
            gni_per_capita=float(gni_per_capita),
            model_type=model_type
        )
        
        end_time = time.perf_counter()
        processing_time_ms = int((end_time - start_time) * 1000)
        if processing_time_ms == 0:
            processing_time_ms = 1  # Clamped to at least 1ms
            
        # Increment prediction counter
        predictions_run_counter += 1
        
        # Merge metrics
        response = {
            "hdi": pred_res["hdi"],
            "life_expectancy_index": pred_res["life_expectancy_index"],
            "education_index": pred_res["education_index"],
            "income_index": pred_res["income_index"],
            "category": get_hdi_category(pred_res["hdi"]),
            "confidence": pred_res["confidence"],
            "rmse": pred_res["rmse"],
            "mae": pred_res["mae"],
            "r2": pred_res["r2"],
            "processing_time_ms": processing_time_ms,
            "model_name": pred_res["model_name"],
            "timestamp": int(time.time())
        }
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({"error": f"Model inference error: {str(e)}"}), 500

@app.route("/api/analytics", methods=["GET"])
def get_analytics():
    if df_dataset is None:
        return jsonify({"error": "Dataset not loaded."}), 500
        
    try:
        # Calculate statistics
        hdi_values = df_dataset[COL_HDI].values
        avg_hdi = float(np.mean(hdi_values))
        
        max_idx = df_dataset[COL_HDI].idxmax()
        min_idx = df_dataset[COL_HDI].idxmin()
        
        highest_hdi = float(df_dataset.loc[max_idx, COL_HDI])
        highest_country = df_dataset.loc[max_idx, COL_COUNTRY]
        lowest_hdi = float(df_dataset.loc[min_idx, COL_HDI])
        lowest_country = df_dataset.loc[min_idx, COL_COUNTRY]
        
        # 1. Progression Trend Log: Sort countries by HDI and pick 15 even steps to show HDI curves
        df_sorted = df_dataset.sort_values(by=COL_HDI).reset_index(drop=True)
        step = max(1, len(df_sorted) // 15)
        trend_data = []
        for i in range(0, len(df_sorted), step):
            row = df_sorted.iloc[i]
            trend_data.append({
                "name": row[COL_COUNTRY],
                "hdi": float(row[COL_HDI]),
                "country": row[COL_COUNTRY]
            })
            
        # 2. Radar Dimension Balance: average LEI, EI, II of dataset
        avg_le = float(df_dataset[COL_LE].mean())
        avg_eys = float(df_dataset[COL_EYS].mean())
        avg_mys = float(df_dataset[COL_MYS].mean())
        avg_gni = float(df_dataset[COL_GNI].mean())
        
        lei = (avg_le - 20) / (85 - 20)
        ei = ((avg_mys / 15) + (avg_eys / 18)) / 2
        ii = (np.log(avg_gni) - np.log(100)) / (np.log(75000) - np.log(100))
        
        radar_data = [
            {"subject": "Longevity (LEI)", "A": round(lei, 3), "fullMark": 1.0},
            {"subject": "Education (EI)", "A": round(ei, 3), "fullMark": 1.0},
            {"subject": "Income (II)", "A": round(ii, 3), "fullMark": 1.0}
        ]
        
        # 3. Scatter Correlation: GNI vs Life Expectancy
        # Downsample to 40 representative countries to avoid rendering bottlenecks
        scatter_sample = df_dataset.sample(n=min(45, len(df_dataset)), random_state=42)
        scatter_data = []
        for _, row in scatter_sample.iterrows():
            scatter_data.append({
                "x": float(row[COL_GNI]),
                "y": float(row[COL_LE]),
                "z": int(float(row[COL_HDI]) * 1000),
                "name": row[COL_COUNTRY],
                "hdi": float(row[COL_HDI])
            })
            
        # 4. Bar Category Distribution count
        categories = df_dataset[COL_HDI].apply(get_hdi_category)
        counts = categories.value_counts()
        
        category_color_map = {
            "Very High": "#3F5C3A",
            "High": "#4E8A5B",
            "Medium": "#B68A3B",
            "Low": "#B54A4A"
        }
        
        bar_data = []
        for cat in ["Very High", "High", "Medium", "Low"]:
            bar_data.append({
                "name": cat,
                "count": int(counts.get(cat, 0)),
                "fill": category_color_map[cat]
            })
            
        analytics_res = {
            "average_hdi": round(avg_hdi, 3),
            "highest_hdi": round(highest_hdi, 3),
            "highest_country": highest_country,
            "lowest_hdi": round(lowest_hdi, 3),
            "lowest_country": lowest_country,
            "total_predictions": predictions_run_counter,
            "trend_data": trend_data,
            "radar_data": radar_data,
            "scatter_data": scatter_data,
            "bar_data": bar_data
        }
        return jsonify(analytics_res), 200
        
    except Exception as e:
        return jsonify({"error": f"Failed to compute analytics: {str(e)}"}), 500

@app.route("/api/model-info", methods=["GET"])
def get_model_info():
    if model_metadata is None:
        return jsonify({"error": "Model metadata not loaded."}), 500
        
    # Inject pipeline steps and logs dynamically
    pipeline = [
        {"step": "1", "title": "Kaggle Data Ingestion", "desc": "Downloads 'iamsouravbanerjee/human-development-index-dataset' from Kaggle Hub."},
        {"step": "2", "title": "OLS Preprocessing", "desc": "Imputes missing values and performs log transform on national income (GNI)."},
        {"step": "3", "title": "Linear Regression Model Fit", "desc": f"Trains Ordinary Least Squares model on {model_metadata.get('dataset_size')} samples."},
        {"step": "4", "title": "REST API Inference", "desc": "Serves predictions with coefficient metrics and normalized indexes."}
    ]
    
    logs = [
        {"date": model_metadata.get("training_date"), "version": "v1.0.0", "event": f"Model successfully fit with R2={model_metadata.get('r2')}"},
        {"date": "June 30, 2026", "version": "v0.9.0", "event": "Wrote preprocessor pipeline to handle log-transformed GNI values."}
    ]
    
    response = {
        "algorithm": model_metadata.get("algorithm"),
        "dataset": model_metadata.get("dataset"),
        "r2": model_metadata.get("r2"),
        "mae": model_metadata.get("mae"),
        "rmse": model_metadata.get("rmse"),
        "features": model_metadata.get("features"),
        "training_date": model_metadata.get("training_date"),
        "dataset_size": model_metadata.get("dataset_size"),
        "pipeline": pipeline,
        "logs": logs
    }
    return jsonify(response), 200

if __name__ == "__main__":
    # Start server on local port 5000
    app.run(host="0.0.0.0", port=5000, debug=True)
