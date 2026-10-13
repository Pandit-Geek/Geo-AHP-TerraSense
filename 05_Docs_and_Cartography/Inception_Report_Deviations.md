# 🔄 Inception Report Deviations & Methodological Evolution

## 📌 Executive Summary
Between the initial submission of the Phase 1 Inception Report and the final delivery of the **Geo-AHP (NBCR)** decision engine, Team TerraSense refined the technical architecture, data fidelity, and mathematical validation. 

These updates transitioned the project from a preliminary risk screening tool into a fully validated, municipal-grade spatial decision-support system aligned with Indian urban guidelines (NDMA, URDPFI, CWC, and the Telangana WALTA Act).

---

## 🔍 Detailed Component Comparison

### 1. Data Fidelity and Dimensional Granularity
* **Inception Phase:** Proposed 4 basic raster overlays (DEM slope, coarse TRMM/CHIRPS precipitation, broad population density, and high-level land use).
* **Final Delivery:** Expanded into a **24-layer multi-criteria framework** partitioned across 3 distinct subsystems:
  - **AHP 1 (Hazard):** 7 high-resolution hydrologic criteria, replacing static rainfall with the USDA SCS Curve Number physical runoff model, Topographic Wetness Index (TWI), flow accumulation log-thalwegs, and Musi River hydrodynamic flood buffers.
  - **AHP 2 (Vulnerability):** 11 socio-economic exposure layers including Land Surface Temperature (LST thermal anomalies), ward-level Per Capita Income (PCI), Gross District Domestic Product (GDDP), and critical infrastructure access buffers (hospitals, schools, transit nodes).
  - **AHP 3 (Feasibility):** 6 civil engineering and planning suitability filters, including Hydrologic Soil Groups (ISRIC OpenLandMap soil texture), slope thresholds ($<5^\circ$ for bioretention), pervious footprint masks, and nala/drain proximity.

### 2. Weight Assignment & Consistency Verification
* **Inception Phase:** Weights were proposed as heuristic estimates based on general literature reviews without formal mathematical checks.
* **Final Delivery:** Implemented Saaty’s **Principal Eigenvector method** with strict validation:
  - Computed maximum eigenvalues ($\lambda_{\max}$), Consistency Indices ($CI$), and Consistency Ratios ($CR$).
  - Hazard matrix ($n=7$, $CR = 0.011$), Vulnerability matrix ($n=11$, $CR = 0.009$), and Feasibility matrix ($n=6$, $CR = 0.017$).
  - All matrices satisfy the academic threshold ($CR < 0.10$).

### 3. Application Architecture & Delivery Medium
* **Inception Phase:** Designed primarily as an offline desktop GIS workflow (manual overlay in QGIS/ArcGIS).
* **Final Delivery:** Shifted to a cloud-native **Google Earth Engine Web Application**:
  - Live interactive UI with dynamic sub-criteria weight normalization.
  - Dynamic Min-Max pixel rescaling computed on the fly.
  - Browser-side GeoTIFF export links for direct download of normalized outputs without GIS software.

---

## 🎯 Summary of Strategic Benefits
1. **Academic Rigor:** Mathematically defensible criteria weights eliminate arbitrary user bias.
2. **Policy Compliance:** Class thresholds directly reflect Indian statutory planning benchmarks (e.g., WALTA lake buffer requirements).
3. **Actionability:** Shifts focus from merely displaying flood hazard to explicitly locating where green infrastructure (bioswales, rain gardens, permeable pavements) can be implemented.