<!-- ========================================================================= -->
<!-- HEADER & BADGES                                                            -->
<!-- ========================================================================= -->

<div align="center">

![TerraSense Banner](05_Docs_and_Cartography/GEE_terrasense_banner_100px.png)

# 🌿 **Geo-AHP: Nature-Based Climate Resilience (NBCR)** 🌿
### *An Open-Data Geospatial Decision-Support Tool for Urban Flood Mitigation*

[![Challenge](https://img.shields.io/badge/Code4Nature-2026_Finalist-1b4332?style=for-the-badge&logo=leaflet)](https://www.indiaobservatory.org.in/code-for-nature-challenge-2026)
[![GEE App](https://img.shields.io/badge/GEE_App-LIVE_DASHBOARD-2d6a4f?style=for-the-badge&logo=googleearthengine&logoColor=white)](https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr)
[![Data Engine](https://img.shields.io/badge/Data_Storage-GOOGLE_DRIVE-40916c?style=for-the-badge&logo=googledrive&logoColor=white)](https://drive.google.com/drive/folders/14dEnok17cJON7phxyG8L3wkMXf3H9wSu?usp=sharing)
[![License](https://img.shields.io/badge/License-CC_BY_4.0-52b788?style=for-the-badge)](https://creativecommons.org/licenses/by/4.0/)

---

### **📍 Target Area:** Greater Hyderabad Municipal Corporation (GHMC), Telangana, India  
### **👥 Team TerraSense:** Prachi Yadav (Lead) | Suraj Vekhande | Aditi Chakradhari  

[🌐 Launch Live Interactive GEE App](https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr) • [📁 Download Raster Assets (Drive)](https://drive.google.com/drive/folders/14dEnok17cJON7phxyG8L3wkMXf3H9wSu?usp=sharing)

---

</div>

<div align="center">
<img src="05_Docs_and_Cartography/GEE_TerrasenseLogo.jpg" width="180" alt="TerraSense Logo"/>
</div>

---

## 📖 **Table of Contents**
1. [Executive Summary & Core Concept](#-1-executive-summary--core-concept)
2. [Key Deviations from Inception Report](#-2-key-deviations-from-inception-report)
3. [System Architecture & Workflow](#-3-system-architecture--workflow)
4. [Master 24-Layer Multi-Criteria Matrix](#-4-master-24-layer-multi-criteria-matrix)
5. [AHP Mathematical Grounding & Consistency Metrics](#-5-ahp-mathematical-grounding--consistency-metrics)
6. [Interactive Web App Features](#-6-interactive-web-app-features)
7. [Sustainability, Adoption & Policy Integration](#-7-sustainability-adoption--policy-integration)
8. [Team Learnings & Key Insights](#-8-team-learnings--key-insights)
9. [Open Source Licensing & Data Attribution](#-9-open-source-licensing--data-attribution)

---

## 🎯 **1. Executive Summary & Core Concept**

Rapid urbanization across **Hyderabad** has replaced natural permeable catchments, wetlands, and open spaces with dense concrete surfaces. During monsoon cloudbursts, this drastic loss of surface infiltration triggers flash waterlogging, overwhelming municipal drainage channels.

**Geo-AHP** bridges the gap between static flood risk mapping and actionable urban planning. Rather than simply showing *where it floods*, Geo-AHP outputs the **Nature-Based Climate Resilience Priority Index (NBCRPI)**—a spatially explicit score that guides urban authorities (GHMC/HMDA) on **where to implement green-blue infrastructure** (bioswales, rain gardens, permeable pavements, lake rejuvenation, and retention swales) for maximum flood reduction and ecosystem benefit.

[Flood Hazard] (45%) ──┐ ├──> [Multi-Criteria AHP Engine] ──> [Min-Max Normalization] ──> [NBCRPI Priority Map] [Vulnerability] (30%) ──┤ (0 = Low, 1 = High) (Zoning Guidelines) [Feasibility] (25%) ──┘

---

## 🔄 **2. Key Deviations from Inception Report**

During the development period, our team refined the framework to enhance academic rigor, spatial resolution, and municipal policy alignment:

| Aspect | Inception Report Baseline | Final Deployed Submission | Strategic Advantage & Justification |
| :--- | :--- | :--- | :--- |
| **Data Granularity** | 4 simplified core datasets | **24 high-resolution criteria layers** across 3 AHP dimensions | Eliminates coarse spatial generalizations; captures micro-topographic pooling, thermal stress, and soil infiltration. |
| **Criteria Weights** | High-level component estimates | **Mathematically proven Eigenvector weights** (\\(\text{CR} < 0.10\\)) | Verifies that expert pairwise matrices meet strict academic consistency limits before running overlay calculations. |
| **Hazard Modeling** | Static rainfall depth | **USDA SCS Curve Number Direct Runoff Model** + TWI + Musi River Inundation | Incorporates surface permeability and physical runoff generation rather than relying on raw rainfall alone. |
| **Socio-Economic Exposure** | Basic population grid | **LST Thermal Burden + Income (PCI) + GDDP + Infrastructure Buffers** | Evaluates compound vulnerabilities, targeting interventions where flood risk intersects with urban heat and low income. |
| **User Access** | Desktop GIS workflows | **Standalone Google Earth Engine Web App** + Direct GeoTIFF Downloads | Provides an interactive, no-code web dashboard accessible to city planners on any device without GIS software. |

---

## 📐 **3. System Architecture & Workflow**

Our methodology connects cloud-native satellite ingestion, automated raster processing, AHP matrix validation, and multi-platform output distribution:

+---------------------------------------------------------------------------------------------------+ | STAGE 1: CLOUD-NATIVE OPEN DATA INGESTION | | Copernicus DEM (30m) | Sentinel-2 L2A (10m) | CHIRPS Monsoon Rain | WorldPop (100m) | OpenStreetMap | +---------------------------------------------------------------------------------------------------+ │ ▼ +---------------------------------------------------------------------------------------------------+ | STAGE 2: AUTOMATED FEATURE PREPROCESSING | | • Terrain: Slope & Flow Accumulation (Log) • Hydrology: SCS Direct Runoff & NDWI | | • Spectral: NDBI Impervious Mask & LST (°C) • Soil: OpenLandMap ISRIC Soil Texture -> HSG | | • Buffers: Proximity to Waterbodies, Roads, Railways, Slums, Schools, Hospitals & Parks | +---------------------------------------------------------------------------------------------------+ │ ▼ +---------------------------------------------------------------------------------------------------+ | STAGE 3: GEE-AHP DECISION & VALIDATION ENGINE | | 1. Reclassify Continuous Rasters to 1-5 Priority Scale (NDMA / URDPFI / WHO Guidelines) | | 2. Calculate Eigenvector Weights & Eigenvalue (lambda_max) | | 3. Validate Consistency Index (CI) & Consistency Ratio (CR < 0.10) | | 4. Compute Weighted Sum & Apply Min-Max Normalization: NBCR = (Pixel - Min) / (Max - Min) | +---------------------------------------------------------------------------------------------------+ │ ▼ +---------------------------------------------------------------------------------------------------+ | STAGE 4: INTERACTIVE GIS & DESKTOP MULTI-FORMAT DELIVERY | | • Public Live Web App (Real-time Sliders) • Direct GeoTIFF Browser Downloads | | • Background Google Drive Export Tasks • ArcGIS Pro / QGIS Local Layout Templates | +---------------------------------------------------------------------------------------------------+

---

## 📊 **4. Master 24-Layer Multi-Criteria Matrix**

Every raster layer was reclassified onto a **1 to 5 priority scale** (\\(1 = \text{Very Low}\\), \\(5 = \text{Very High}\\)) grounded in **NDMA**, **URDPFI**, **WHO**, and **Telangana WALTA Act** planning guidelines.

### 🌊 **AHP 1: Hazard & Hydrologic Pressure (Macro Weight = 45%)**
*Where is the physical flood threat and water accumulation highest?*

| Layer Code | Full Criteria Name | Spatial Res. | Default Weight | Reclassification Logic (1 to 5 Scale) | Policy / Engineering Justification |
| :---: | :--- | :---: | :---: | :--- | :--- |
| `PRC` | Monsoon Precipitation Depth | 5.5 km | **12.63%** | **1:** <600mm, **2:** 600–700mm, **3:** 700–780mm, **4:** 780–860mm, **5:** >860mm | Captures spatial micro-climatic rainfall variations during monsoon accumulation. |
| `ROF` | SCS Direct Runoff Depth | 30 m | **17.71%** | **1:** <200mm, **2:** 200–350mm, **3:** 350–480mm, **4:** 480–600mm, **5:** >600mm | USDA SCS Curve Number model; NDMA guidelines emphasize prioritizing high runoff zones. |
| `FLA` | Flow Accumulation (Log) | 90 m | **15.08%** | **1:** <0.5, **2:** 0.5–1.2, **3:** 1.2–2.0, **4:** 2.0–2.8, **5:** >2.8 | Higher log values indicate natural drainage channels (thalwegs) prone to flash routing. |
| `FLD` | Dist. to Historical Flood Spots | 30 m | **15.08%** | **5:** 0–250m, **4:** 250–500m, **3:** 500–1000m, **2:** 1000–2000m, **1:** >2000m | *Inverse.* Areas near historic inundation points hold the highest repeat flood probability. |
| `WBD` | Dist. to Surface Waterbodies | 30 m | **6.72%** | **5:** 0–100m, **4:** 100–250m, **3:** 250–500m, **2:** 500–1000m, **1:** >1000m | *Inverse.* Aligns with Telangana WALTA Act defining critical riparian lake buffer zones. |
| `MSI` | Inundation Depth along Musi River | 30 m | **17.71%** | **1:** <1m, **2:** 1–3m, **3:** 3–6m, **4:** 6–10m, **5:** >10m | Central Water Commission (CWC) hydrodynamic danger levels during river surges. |
| `TWI` | Topographic Wetness Index | 30 m | **15.08%** | **1:** <11, **2:** 11–13, **3:** 13–17, **4:** 17–20, **5:** >20 | Identifies micro-topographic depressions where saturated soils cause localized ponding. |

---

### 🏙️ **AHP 2: Socio-Economic Vulnerability & Exposure (Macro Weight = 30%)**
*Who and what assets are most vulnerable to disruption?*

| Layer Code | Full Criteria Name | Spatial Res. | Default Weight | Reclassification Logic (1 to 5 Scale) | Policy / Engineering Justification |
| :---: | :--- | :---: | :---: | :--- | :--- |
| `POP` | Population Density Exposure | 100 m | **16.71%** | **1:** <20, **2:** 20–60, **3:** 60–120, **4:** 120–200, **5:** >200 people/cell | URDPFI density benchmarks; hyper-dense wards suffer magnified health/safety risks. |
| `SLM` | Proximity to Informal Slums | 30 m | **16.71%** | **5:** 0–100m, **4:** 100–250m, **3:** 250–500m, **2:** 500–1000m, **1:** >1000m | *Inverse.* Informal settlements lack structural drainage defenses, requiring municipal priority. |
| `PHC` | Proximity to Primary Health Centres | 30 m | **5.57%** | **5:** 0–250m, **4:** 250–500m, **3:** 500–1000m, **2:** 1000–2000m, **1:** >2000m | *Inverse.* Safeguarding emergency healthcare routes during extreme storm events. |
| `HSP` | Proximity to Major Hospitals | 30 m | **7.89%** | **5:** 0–250m, **4:** 250–500m, **3:** 500–1000m, **2:** 1000–2000m, **1:** >2000m | *Inverse.* Critical medical infrastructure must remain accessible during severe floods. |
| `SCH` | Proximity to Schools | 30 m | **5.57%** | **5:** 0–150m, **4:** 150–300m, **3:** 300–600m, **2:** 600–1200m, **1:** >1200m | *Inverse.* Children represent a sensitive demographic; safeguarding school access is vital. |
| `ROD` | Proximity to Road Networks | 30 m | **9.91%** | **5:** 0–50m, **4:** 50–150m, **3:** 150–300m, **2:** 300–1000m, **1:** >1000m | *Inverse.* Transit disruptions halt city economic function and emergency response. |
| `RLW` | Proximity to Railway Lines | 30 m | **4.77%** | **5:** 0–50m, **4:** 50–150m, **3:** 150–300m, **2:** 300–1000m, **1:** >1000m | *Inverse.* Rail corridors act as major regional transport lifelines. |
| `PCI` | Per Capita Income | Ward | **5.57%** | **5:** <4L, **4:** 4L–5L, **3:** 5L–6L, **2:** 6L–8L, **1:** >8L Rs | *Inverse.* Lower income indicates reduced financial recovery capacity after flood losses. |
| `GDP` | Gross District Domestic Product | Ward | **5.57%** | **5:** >200K, **4:** 150K–200K, **3:** 100K–150K, **2:** 80K–100K, **1:** <80K Cr | Concentrated economic assets and commercial infrastructure exposed to damage. |
| `LST` | Land Surface Temperature (°C) | 30 m | **11.82%** | **1:** <33°C, **2:** 33–37°C, **3:** 37–41°C, **4:** 41–45°C, **5:** >45°C | WHO heat thresholds; targeting \\(>45^\circ\text{C}\\) maximizes vegetative cooling co-benefits. |
| `TRN` | Transit Kernel Density | 30 m | **9.91%** | **1:** <5, **2:** 5–10, **3:** 10–20, **4:** 20–30, **5:** >30 | Dense transport networks reflect high concrete sealing and major traffic disruption risk. |

---

### 🛠️ **AHP 3: Feasibility for Nature-Based Interventions (Macro Weight = 25%)**
*Where can green infrastructure be physically, legally, and economically constructed?*

| Layer Code | Full Criteria Name | Spatial Res. | Default Weight | Reclassification Logic (1 to 5 Scale) | Policy / Engineering Justification |
| :---: | :--- | :---: | :---: | :--- | :--- |
| `OPS` | Proximity to Public Open Spaces | 30 m | **14.74%** | **5:** 0–100m, **4:** 100–300m, **3:** 300–600m, **2:** 600–1000m, **1:** >1000m | *Inverse.* Land acquisition is a major barrier; public open space offers low-cost footprints. |
| `PRK` | Proximity to Urban Parks | 30 m | **11.71%** | **5:** 0–100m, **4:** 100–300m, **3:** 300–600m, **2:** 600–1000m, **1:** >1000m | *Inverse.* Municipal parklands provide ready spaces for rain gardens and retention basins. |
| `DRN` | Proximity to Drainage / Nalas | 30 m | **18.26%** | **5:** 0–50m, **4:** 50–150m, **3:** 150–300m, **2:** 300–600m, **1:** >600m | *Inverse.* Bioswales must sit near drainage corridors to intercept runoff before channel entry. |
| `PRV` | Permeable Surface Footprint | 10 m | **20.64%** | **5:** 1 (Pervious Soil/Veg), **1:** 0 (Impervious Concrete) | Pervious ground requires simple excavation; concrete requires costly demolition. |
| `SLP` | Terrain Slope Suitability Filter | 30 m | **16.40%** | **5:** 0–2°, **4:** 2–5°, **3:** 5–10°, **2:** 10–15°, **1:** >15° | Civil engineering standards require \\(<5^\circ\\) slope for bioretention swales to prevent soil erosion. |
| `HSG` | Hydrologic Soil Groups (A–D) | 30 m | **18.26%** | **5:** Class A (Sand/Loam), **4:** Class B, **2:** Class C, **1:** Class D (Heavy Clay) | USDA soil groups; Class A supports deep infiltration, Class D causes ponding. |

---

## 🧮 **5. AHP Mathematical Grounding & Consistency Metrics**

To ensure our pairwise comparison matrices were mathematically sound, every matrix was evaluated for consistency using the **Principal Eigenvector** method.

### **Mathematical Formulation:**
\\[\mathbf{A} \cdot \mathbf{w} = \lambda_{\max} \cdot \mathbf{w}\\]

\\[\text{CI} = \frac{\lambda_{\max} - n}{n - 1}, \quad \text{CR} = \frac{\text{CI}}{\text{RI}}\\]

Where \\(n\\) is the matrix dimension, \\(\text{CI}\\) is the Consistency Index, \\(\text{RI}\\) is the Random Index, and \\(\text{CR}\\) is the Consistency Ratio. **A matrix is validated if \\(\text{CR} < 0.10\\).**

### **Calculated Verification Results:**

=================================================================================== AHP DIMENSION MATRIX | DIMENSION (n) | LAMBDA MAX (λ_max) | CI | CR SCORE | STATUS
AHP 1: Hazard Subsystem | n = 7 | 7.087801 | 0.01463 | 0.011086 | ✅ PASSED AHP 2: Vulnerability | n = 11 | 11.145052 | 0.01451 | 0.009606 | ✅ PASSED AHP 3: Feasibility | n = 6 | 6.109668 | 0.02193 | 0.017688 | ✅ PASSED

> **Result:** All three matrices achieved \\(\text{CR} \le 0.017\\), well below the maximum allowable threshold of \\(0.10\\). This confirms that our criteria weights are logically consistent.

---

## 🖥️ **6. Interactive Web App Features**

Our standalone **GEE Web Application** provides an interactive experience for judges, city officials, and the public:

*   **Live Multi-Tier Sliders:** Includes 24 individual sub-criteria sliders plus 3 macro-category sliders, allowing users to test custom weighting scenarios.
*   **Real-Time Validation Engine:** Ensures each category sums to \\(1.000\\) (\\(100\%\\)). The "Run Analysis" button automatically disables if weights are unbalanced, displaying helpful status messaging.
*   **Dynamic Min-Max Normalization:** Automatically rescales the output raster between \\(0\\) and \\(1\\) on the fly:
    \\[\text{NBCRPI}_{\text{Normalized}} = \frac{\text{Pixel}_{\text{Raw}} - \text{Pixel}_{\min}}{\text{Pixel}_{\max} - \text{Pixel}_{\min}}\\]
*   **On-the-Fly GeoTIFF Downloads:** Generates browser download links for all 4 output rasters (`AHP1_Hazard`, `AHP2_Vulnerability`, `AHP3_Feasibility`, and `NBCRPI_Master_Index`).
*   **Clean Spatial Boundaries:** Applies a master spatial mask to eliminate buffer edge artifacts, displaying clean cartography over Hyderabad.

---

## 🏛️ **7. Sustainability, Adoption & Policy Integration**

For a solution to create lasting value, it must be adoptable by local governance bodies:

1.  **Integration with GHMC & HMDA:** Geo-AHP outputs clear zoning priority classes, allowing the **Greater Hyderabad Municipal Corporation** to target municipal funds toward high-priority wards needing rain gardens and bioswales.
2.  **Compliance with the Telangana WALTA Act:** Incorporates buffer zones around surface waterbodies, directly aligning with state water conservation mandates.
3.  **Hosting on the India Observatory:** Built using 100% open data and FOSS tools, allowing the entire pipeline to be hosted directly on the **India Observatory** platform for public access.
4.  **One-Click Scalability:** Because the pipeline runs on GEE, urban planners can scale the model to any city in India (e.g., Warangal, Visakhapatnam, or Bengaluru) simply by updating the study area boundary polygon.

---

## 💡 **8. Team Learnings & Key Insights**

*   **Move Beyond Raw Risk Mapping:** The biggest insight gained during Code4Nature was shifting from "where it floods" to **"where green infrastructure can fix it."** Intersecting hazard with intervention feasibility creates actionable urban planning tools.
*   **Hydrological Curve Numbers vs. Simple Rainfall:** Factoring in soil infiltration (USDA HSG) and land cover (Sentinel-2 ISF) using the **SCS Curve Number model** provided a clearer picture of flash flood generation than raw rainfall data alone.
*   **Cloud Processing for Accessibility:** Relying on GEE's cloud infrastructure eliminated local hardware barriers, allowing complex multi-criteria calculations across millions of raster pixels to execute in seconds.

---

## ⚖️ **9. Open Source Licensing & Data Attribution**

### **Licensing Terms:**
This repository and all its accompanying code, scripts, configuration files, and documentation are licensed under the **Creative Commons Attribution 4.0 International (CC-BY 4.0)** license. FES and the India Observatory are granted full rights to host, modify, and distribute this tool for public use.

### **Open Dataset Attributions:**
- **Copernicus DEM (GLO-30):** European Space Agency (ESA) / Copernicus Programme
- **Sentinel-2 L2A Imagery:** European Space Agency (ESA) Copernicus Sentinel Data
- **WorldPop Density:** WorldPop Project, University of Southampton
- **CHIRPS Rainfall:** Climate Hazards Center, UC Santa Barbara
- **JRC Global Surface Water:** EC Joint Research Centre
- **OpenLandMap Soil Texture:** ISRIC — World Soil Information
- **OpenStreetMap Data:** © OpenStreetMap contributors (ODbL)
- **Google Open Buildings V3:** Google Research

---

<div align="center">

### **🌿 CODE4NATURE CHALLENGE 2026 — TEAM TERRASENSE 🌿**
*Building resilient, water-sensitive cities through open data and nature-based solutions.*

</div>
