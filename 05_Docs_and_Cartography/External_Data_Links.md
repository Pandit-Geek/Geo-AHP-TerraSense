# 🔗 External Spatial Data & Asset Links

Due to Git file size limits for heavy multi-band GeoTIFF binaries, all processed rasters and GEE assets are hosted publicly on cloud storage for evaluation and verification.

---

## 🌐 Live Application & Repositories
* **Live Interactive GEE Web App:**  
  https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr
* **Official Code Repository:**  
  https://gitlab.indiaobservatory.org.in/prachi/geo-ahp-terrasense

---

## 📁 Google Drive Raster Archive
All final composite rasters, intermediate reclassified criteria layers, and vector boundaries (GHMC study area) are available with public read permissions:
* **Google Drive Master Folder:**  
  https://drive.google.com/drive/folders/14dEnok17cJON7phxyG8L3wkMXf3H9wSu?usp=sharing

### Contents of Drive Folder:
1. `AHP1_Hazard_Composite_30m.tif` (Normalized flood hazard raster)
2. `AHP2_Vulnerability_Composite_30m.tif` (Normalized socio-economic exposure raster)
3. `AHP3_Feasibility_Composite_30m.tif` (Normalized NbS suitability raster)
4. `NBCRPI_Master_Index_30m.tif` (Final Nature-Based Climate Resilience Priority Index)
5. `GHMC_Boundary_Clean.geojson` / `.shp` (Study boundary mask)
6. `Criteria_Rasters_1_to_5/` (Directory containing all 24 individual reclassified criteria rasters)

---

## 🛰️ Google Earth Engine Asset Endpoints
All GEE Image Collections powering the live app have been set to **Public Read Access**:
* `users/geejavascriptcode/AHP1_HZD`
* `users/geejavascriptcode/AHP2_VUL`
* `users/geejavascriptcode/AHP3_FSB`