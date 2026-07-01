import os
import glob
import pandas as pd
import kagglehub

# Kaggle dataset coordinates
DATASET_NAME = "iamsouravbanerjee/human-development-index-dataset"

# Target columns for year 2021 (the most complete recent census year in the dataset)
COL_COUNTRY = "Country"
COL_ISO3 = "ISO3"
COL_HDI = "Human Development Index (2021)"
COL_LE = "Life Expectancy at Birth (2021)"
COL_EYS = "Expected Years of Schooling (2021)"
COL_MYS = "Mean Years of Schooling (2021)"
COL_GNI = "Gross National Income Per Capita (2021)"

def load_clean_dataset():
    """
    Downloads the dataset from Kaggle, loads the primary CSV,
    filters relevant indicator columns, drops NaN entries, and returns the DataFrame.
    """
    print("Downloading HDI dataset via kagglehub...")
    path = kagglehub.dataset_download(DATASET_NAME)
    
    csv_files = glob.glob(os.path.join(path, "*.csv"))
    if not csv_files:
        raise FileNotFoundError(f"No CSV files found in kagglehub path: {path}")
    
    csv_path = csv_files[0]
    print(f"Loading CSV from: {csv_path}")
    
    # Read CSV
    df = pd.read_csv(csv_path)
    
    # Filter for necessary columns
    target_cols = [COL_ISO3, COL_COUNTRY, COL_HDI, COL_LE, COL_EYS, COL_MYS, COL_GNI]
    
    # Ensure all columns exist in the DataFrame
    missing_cols = [c for c in target_cols if c not in df.columns]
    if missing_cols:
        raise KeyError(f"Missing columns in downloaded CSV: {missing_cols}")
        
    # Select subset
    df_clean = df[target_cols].copy()
    
    # Clean numeric columns (convert to float and drop NaNs)
    numeric_cols = [COL_HDI, COL_LE, COL_EYS, COL_MYS, COL_GNI]
    for col in numeric_cols:
        df_clean[col] = pd.to_numeric(df_clean[col], errors='coerce')
        
    # Drop rows containing NaNs in essential features
    df_clean = df_clean.dropna(subset=target_cols)
    
    # Reset index
    df_clean = df_clean.reset_index(drop=True)
    print(f"Dataset preprocessed. Shape: {df_clean.shape}")
    
    return df_clean
