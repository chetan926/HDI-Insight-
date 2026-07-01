import os
import glob
import pandas as pd
import kagglehub

print("Downloading dataset...")
path = kagglehub.dataset_download("iamsouravbanerjee/human-development-index-dataset")
print("Downloaded to:", path)
csv_files = glob.glob(os.path.join(path, "*.csv"))
print("Found CSVs:", csv_files)
if csv_files:
    df = pd.read_csv(csv_files[0])
    print("DataFrame shape:", df.shape)
    
    # Filter columns
    hdi_cols = [c for c in df.columns if 'hdi' in c.lower()]
    le_cols = [c for c in df.columns if 'le_' in c.lower() or 'life' in c.lower()]
    eys_cols = [c for c in df.columns if 'eys' in c.lower() or 'expected' in c.lower()]
    mys_cols = [c for c in df.columns if 'mys' in c.lower() or 'mean' in c.lower()]
    gni_cols = [c for c in df.columns if 'gni' in c.lower() or 'income' in c.lower()]
    
    print("\nSome columns:")
    print("HDI columns (first 5):", hdi_cols[:5])
    print("Life Expectancy columns (first 5):", le_cols[:5])
    print("Expected Schooling columns (first 5):", eys_cols[:5])
    print("Mean Schooling columns (first 5):", mys_cols[:5])
    print("GNI columns (first 5):", gni_cols[:5])
    
    # Let's print the first row for India or US if exists
    print("\nFirst row of data:")
    print(df[['country', 'hdi_2021', 'le_2021', 'eys_2021', 'mys_2021', 'gnipc_2021']].dropna().head(3).to_dict(orient='records'))
