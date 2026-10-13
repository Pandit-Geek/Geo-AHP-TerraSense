"""
Geo-AHP: Nature-Based Climate Resilience (NBCR)
ArcGIS Pro / ArcPy Automated Weighted Linear Combination & Min-Max Normalization
Target Area: Greater Hyderabad Municipal Corporation (GHMC)
Team TerraSense | Code4Nature Challenge 2026
"""

import os
import arcpy
from arcpy.sa import Raster, Con, IsNull

# Check out Spatial Analyst license
arcpy.CheckOutExtension("Spatial")
arcpy.env.overwriteOutput = True

# -------------------------------------------------------------------------
# 1. WORKSPACE SETUP
# -------------------------------------------------------------------------
# Set paths to your local workspace and reclassified raster folder
WORKSPACE = r"C:\GeoAHP_TerraSense\Data"
OUTPUT_DIR = r"C:\GeoAHP_TerraSense\Outputs"
arcpy.env.workspace = WORKSPACE

if not os.path.exists(OUTPUT_DIR):
    os.makedirs(OUTPUT_DIR)

# -------------------------------------------------------------------------
# 2. AHP EIGENVECTOR WEIGHTS (Mathematically validated CR < 0.10)
# -------------------------------------------------------------------------
# Macro subsystem weights
W_HAZARD = 0.45
W_VULNERABILITY = 0.30
W_FEASIBILITY = 0.25

# AHP 1: Hazard Subsystem (CR = 0.011086)
W_HZD = {
    "PRC": 0.1263,  # Monsoon Precipitation Depth
    "ROF": 0.1771,  # SCS Direct Runoff Depth
    "FLA": 0.1508,  # Flow Accumulation (Log)
    "FLD": 0.1508,  # Proximity to Historical Flood Spots
    "WBD": 0.0672,  # Proximity to Waterbodies
    "MSI": 0.1771,  # Musi River Inundation Depth
    "TWI": 0.1508   # Topographic Wetness Index
}

# AHP 2: Socio-Economic Vulnerability Subsystem (CR = 0.009606)
W_VUL = {
    "POP": 0.1671,  # Population Density Exposure
    "SLM": 0.1671,  # Proximity to Informal Slums
    "PHC": 0.0557,  # Proximity to Primary Health Centres
    "HSP": 0.0789,  # Proximity to Major Hospitals
    "SCH": 0.0557,  # Proximity to Schools
    "ROD": 0.0991,  # Proximity to Road Networks
    "RLW": 0.0477,  # Proximity to Railway Corridors
    "PCI": 0.0557,  # Per Capita Income
    "GDP": 0.0557,  # Gross District Domestic Product
    "LST": 0.1182,  # Land Surface Temperature
    "TRN": 0.0991   # Transit Kernel Density
}

# AHP 3: Nature-Based Feasibility Subsystem (CR = 0.017688)
W_FSB = {
    "OPS": 0.1474,  # Proximity to Public Open Spaces
    "PRK": 0.1171,  # Proximity to Urban Parks
    "DRN": 0.1826,  # Proximity to Drainage / Nalas
    "PRV": 0.2064,  # Permeable Surface Footprint
    "SLP": 0.1640,  # Terrain Slope Suitability
    "HSG": 0.1826   # Hydrologic Soil Groups
}

# -------------------------------------------------------------------------
# 3. HELPER FUNCTIONS
# -------------------------------------------------------------------------
def compute_subsystem(layer_weights, prefix):
    """Computes the weighted sum of reclassified 1-5 criteria layers."""
    print(f"Calculating {prefix} Subsystem...")
    weighted_sum = None
    for code, weight in layer_weights.items():
        raster_path = os.path.join(WORKSPACE, f"{code}_Reclass.tif")
        r = Raster(raster_path)
        if weighted_sum is None:
            weighted_sum = r * weight
        else:
            weighted_sum = weighted_sum + (r * weight)
    return weighted_sum

def min_max_normalize(raster_obj):
    """Applies standard Min-Max normalization: (Pixel - Min) / (Max - Min)."""
    p_min = float(raster_obj.minimum)
    p_max = float(raster_obj.maximum)
    return (raster_obj - p_min) / (p_max - p_min)

# -------------------------------------------------------------------------
# 4. EXECUTION PIPELINE
# -------------------------------------------------------------------------
try:
    # Step A: Calculate Subsystems
    hzd_raw = compute_subsystem(W_HZD, "Hazard")
    hzd_norm = min_max_normalize(hzd_raw)
    hzd_norm.save(os.path.join(OUTPUT_DIR, "AHP1_Hazard_Normalized.tif"))
    print("AHP 1 Hazard Layer Exported.")

    vul_raw = compute_subsystem(W_VUL, "Vulnerability")
    vul_norm = min_max_normalize(vul_raw)
    vul_norm.save(os.path.join(OUTPUT_DIR, "AHP2_Vulnerability_Normalized.tif"))
    print("AHP 2 Vulnerability Layer Exported.")

    fsb_raw = compute_subsystem(W_FSB, "Feasibility")
    fsb_norm = min_max_normalize(fsb_raw)
    fsb_norm.save(os.path.join(OUTPUT_DIR, "AHP3_Feasibility_Normalized.tif"))
    print("AHP 3 Feasibility Layer Exported.")

    # Step B: Master Nature-Based Climate Resilience Priority Index (NBCRPI)
    print("Calculating Master Composite Index (NBCRPI)...")
    nbcrpi_raw = (hzd_norm * W_HAZARD) + (vul_norm * W_VULNERABILITY) + (fsb_norm * W_FEASIBILITY)
    nbcrpi_final = min_max_normalize(nbcrpi_raw)
    nbcrpi_final.save(os.path.join(OUTPUT_DIR, "NBCRPI_Master_Index.tif"))
    print(f"Success! Master composite raster saved to {OUTPUT_DIR}\\NBCRPI_Master_Index.tif")

except Exception as e:
    print(f"Error during execution: {e}")

finally:
    arcpy.CheckInExtension("Spatial")