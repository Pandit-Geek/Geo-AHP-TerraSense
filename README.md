<!-- ========================================================================= -->
<!-- HEADER & BADGES -->
<!-- ========================================================================= -->

<div align="center">

<img src="05_Docs_and_Cartography/GEE_terrasense_banner_100px.png" alt="TerraSense banner" width="100%">

# 🌿 **Geo-AHP: Nature-Based Climate Resilience (NBCR)** 🌿

### *An Open-Data Geospatial Decision-Support Tool for Urban Flood Mitigation*

[![Challenge](https://img.shields.io/badge/Code4Nature-2026_Finalist-1b4332?style=for-the-badge&logo=leaflet)](https://www.indiaobservatory.org.in/code-for-nature-challenge-2026)
[![GEE App](https://img.shields.io/badge/GEE_App-LIVE_DASHBOARD-2d6a4f?style=for-the-badge&logo=googleearthengine&logoColor=white)](https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr)
[![Data Engine](https://img.shields.io/badge/Data_Storage-GOOGLE_DRIVE-40916c?style=for-the-badge&logo=googledrive&logoColor=white)](https://drive.google.com/drive/folders/14dEnok17cJON7phxyG8L3wkMXf3H9wSu?usp=sharing)
[![License](https://img.shields.io/badge/License-CC_BY_4.0-52b788?style=for-the-badge)](https://creativecommons.org/licenses/by/4.0/)

---

### 📍 **Target Area:** Greater Hyderabad Municipal Corporation (GHMC), Telangana, India

### 👥 **Team TerraSense:** Prachi Yadav (Lead) | Suraj Vekhande | Aditi Chakradhari

[🌐 Launch Live Interactive GEE App](https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr) • [📁 Download Raster Assets (Google Drive)](https://drive.google.com/drive/folders/14dEnok17cJON7phxyG8L3wkMXf3H9wSu?usp=sharing)

</div>

<div align="center">
  <img src="05_Docs_and_Cartography/GEE_TerrasenseLogo.jpg" width="180" alt="TerraSense logo">
</div>

---

## 📖 Table of Contents

1. [Executive Summary & Core Concept](#executive-summary)
2. [Key Deviations from Inception Report](#key-deviations)
3. [System Architecture & Workflow](#system-architecture)
4. [Master 24-Layer Multi-Criteria Matrix](#master-matrix)
5. [AHP Mathematical Grounding & Consistency Metrics](#ahp-metrics)
6. [Interactive Web App Features](#web-app)
7. [Sustainability, Adoption & Policy Integration](#sustainability)
8. [Team Learnings & Key Insights](#team-learnings)
9. [Open Source Licensing & Data Attribution](#licensing)

---

<a name="executive-summary"></a>
## 🎯 1. Executive Summary & Core Concept

Rapid urbanization across **Hyderabad** has replaced natural permeable catchments, wetlands, and open spaces with dense concrete surfaces. During monsoon cloudbursts, this loss of surface infiltration can contribute to flash waterlogging and overwhelm municipal drainage channels.

**Geo-AHP** bridges the gap between static flood-risk mapping and actionable urban planning. Rather than simply showing *where flooding may occur*, Geo-AHP produces the **Nature-Based Climate Resilience Priority Index (NBCRPI)**. This spatial score helps urban authorities such as GHMC and HMDA identify where to consider green-blue infrastructure, including bioswales, rain gardens, permeable pavements, lake rejuvenation, and retention swales.

### Conceptual workflow

```text
Flood Hazard (45%) ─────┐
                        ├──> Multi-Criteria AHP Engine
Vulnerability (30%) ────┤              |
                        |              v
Feasibility (25%) ──────┘      Min-Max Normalization
                                       |
                                       v
                              NBCRPI Priority Map
                              (0 = Low, 1 = High)
```

---

<a name="key-deviations"></a>
## 🔄 2. Key Deviations from Inception Report

During development, the team refined the framework to improve academic rigor, spatial detail, and municipal policy relevance.

| Aspect | Inception Report Baseline | Final Deployed Submission | Strategic Advantage and Justification |
|---|---|---|---|
| **Data Granularity** | 4 simplified core datasets | **24 criteria layers** across 3 AHP dimensions | Captures micro-topographic pooling, thermal stress, and soil infiltration in greater detail. |
| **Criteria Weights** | High-level component estimates | **Eigenvector-derived weights** with consistency ratio $CR < 0.10$ | Checks pairwise comparison matrix consistency before overlay calculations. |
| **Hazard Modeling** | Static rainfall depth | **USDA SCS Curve Number direct-runoff model**, TWI, and Musi River inundation | Represents runoff generation and surface permeability rather than rainfall alone. |
| **Socio-Economic Exposure** | Basic population grid | **LST thermal burden, income (PCI), GDDP, and infrastructure buffers** | Considers compound vulnerabilities where flood risk intersects with heat and lower income. |
| **User Access** | Desktop GIS workflows | **Google Earth Engine web app** with direct GeoTIFF downloads | Gives city planners access to an interactive dashboard without requiring desktop GIS software. |

---

<a name="system-architecture"></a>
## 📐 3. System Architecture & Workflow

The methodology connects cloud-based satellite data ingestion, automated raster processing, AHP matrix validation, and multi-platform output delivery.

```text
┌───────────────────────────────────────────────────────────────────────────┐
│ STAGE 1: CLOUD-NATIVE OPEN DATA INGESTION                                 │
│ Copernicus DEM (30 m) | Sentinel-2 L2A (10 m) | CHIRPS monsoon rainfall   │
│ WorldPop (100 m) | OpenStreetMap                                          │
└───────────────────────────────────────────────────────────────────────────┘
                                      |
                                      v
┌───────────────────────────────────────────────────────────────────────────┐
│ STAGE 2: AUTOMATED FEATURE PREPROCESSING                                  │
│ Terrain: slope and log flow accumulation                                  │
│ Hydrology: SCS direct runoff and NDWI                                     │
│ Spectral: NDBI impervious mask and land surface temperature (°C)          │
│ Soil: OpenLandMap ISRIC soil texture converted to HSG                     │
│ Buffers: waterbodies, roads, railways, slums, schools, hospitals and parks│
└───────────────────────────────────────────────────────────────────────────┘
                                      |
                                      v
┌───────────────────────────────────────────────────────────────────────────┐
│ STAGE 3: GEE-AHP DECISION AND VALIDATION ENGINE                           │
│ 1. Reclassify continuous rasters to a 1–5 priority scale                  │
│ 2. Calculate eigenvector weights and the maximum eigenvalue (lambda max)  │
│ 3. Validate the Consistency Index (CI) and Ratio (CR < 0.10)              │
│ 4. Calculate the weighted sum and apply min-max normalization             │
│    NBCRPI = (Pixel - Minimum) / (Maximum - Minimum)                       │
└───────────────────────────────────────────────────────────────────────────┘
                                      |
                                      v
┌───────────────────────────────────────────────────────────────────────────┐
│ STAGE 4: INTERACTIVE GIS AND MULTI-FORMAT DELIVERY                        │
│ Public web app with live sliders | Direct GeoTIFF browser downloads       │
│ Background Google Drive exports | ArcGIS Pro / QGIS layout templates      │
└───────────────────────────────────────────────────────────────────────────┘
```

---

<a name="master-matrix"></a>
## 📊 4. Master 24-Layer Multi-Criteria Matrix

Each raster criterion is reclassified to a **1–5 priority scale**, where 1 represents very low priority and 5 represents very high priority. The framework references NDMA, URDPFI, WHO, and Telangana WALTA Act guidance where applicable. Thresholds should be interpreted in the context of the source data and the study area.

### 🌊 AHP 1: Hazard and Hydrologic Pressure (Macro Weight = 45%)

*Where is the physical flood threat or water accumulation highest?*

| Layer Code | Full Criteria Name | Spatial Resolution | Default Weight | Reclassification Logic (1–5) | Policy / Engineering Justification |
|---|---|---:|---:|---|---|
| `PRC` | Monsoon Precipitation Depth | 5.5 km | **12.63%** | **1:** <600 mm; **2:** 600–700 mm; **3:** 700–780 mm; **4:** 780–860 mm; **5:** >860 mm | Captures spatial variation in monsoon rainfall. |
| `ROF` | SCS Direct Runoff Depth | 30 m | **17.71%** | **1:** <200 mm; **2:** 200–350 mm; **3:** 350–480 mm; **4:** 480–600 mm; **5:** >600 mm | Uses the USDA SCS Curve Number method to identify high-runoff zones. |
| `FLA` | Flow Accumulation (Log) | 90 m | **15.08%** | **1:** <0.5; **2:** 0.5–1.2; **3:** 1.2–2.0; **4:** 2.0–2.8; **5:** >2.8 | Higher log flow-accumulation values can indicate drainage pathways and flow-convergence zones. |
| `FLD` | Distance to Historical Flood Spots | 30 m | **15.08%** | **5:** 0–250 m; **4:** 250–500 m; **3:** 500–1,000 m; **2:** 1,000–2,000 m; **1:** >2,000 m | Inverse scoring: locations closer to recorded flood spots receive higher priority. |
| `WBD` | Distance to Surface Waterbodies | 30 m | **6.72%** | **5:** 0–100 m; **4:** 100–250 m; **3:** 250–500 m; **2:** 500–1,000 m; **1:** >1,000 m | Inverse scoring highlights areas close to waterbodies and potential riparian buffer zones. |
| `MSI` | Inundation Depth along Musi River | 30 m | **17.71%** | **1:** <1 m; **2:** 1–3 m; **3:** 3–6 m; **4:** 6–10 m; **5:** >10 m | Represents mapped inundation depth during river flooding. |
| `TWI` | Topographic Wetness Index | 30 m | **15.08%** | **1:** <11; **2:** 11–13; **3:** 13–17; **4:** 17–20; **5:** >20 | Identifies terrain positions that may accumulate water or remain wet. |

### 🏙️ AHP 2: Socio-Economic Vulnerability and Exposure (Macro Weight = 30%)

*Who and which assets may be most vulnerable to disruption?*

| Layer Code | Full Criteria Name | Spatial Resolution | Default Weight | Reclassification Logic (1–5) | Policy / Engineering Justification |
|---|---|---:|---:|---|---|
| `POP` | Population Density Exposure | 100 m | **16.71%** | **1:** <20; **2:** 20–60; **3:** 60–120; **4:** 120–200; **5:** >200 people/cell | Highlights densely populated areas where flooding may affect more people. |
| `SLM` | Proximity to Informal Settlements | 30 m | **16.71%** | **5:** 0–100 m; **4:** 100–250 m; **3:** 250–500 m; **2:** 500–1,000 m; **1:** >1,000 m | Inverse scoring highlights settlements that may have limited drainage and flood protection. |
| `PHC` | Proximity to Primary Health Centres | 30 m | **5.57%** | **5:** 0–250 m; **4:** 250–500 m; **3:** 500–1,000 m; **2:** 1,000–2,000 m; **1:** >2,000 m | Highlights areas near health centres where access and service continuity matter. |
| `HSP` | Proximity to Major Hospitals | 30 m | **7.89%** | **5:** 0–250 m; **4:** 250–500 m; **3:** 500–1,000 m; **2:** 1,000–2,000 m; **1:** >2,000 m | Considers access to critical medical infrastructure during flood events. |
| `SCH` | Proximity to Schools | 30 m | **5.57%** | **5:** 0–150 m; **4:** 150–300 m; **3:** 300–600 m; **2:** 600–1,200 m; **1:** >1,200 m | Considers the exposure of schools and children to flood-related disruption. |
| `ROD` | Proximity to Road Networks | 30 m | **9.91%** | **5:** 0–50 m; **4:** 50–150 m; **3:** 150–300 m; **2:** 300–1,000 m; **1:** >1,000 m | Represents proximity to transport infrastructure that may be disrupted by flooding. |
| `RLW` | Proximity to Railway Lines | 30 m | **4.77%** | **5:** 0–50 m; **4:** 50–150 m; **3:** 150–300 m; **2:** 300–1,000 m; **1:** >1,000 m | Considers railway corridors as important regional transport infrastructure. |
| `PCI` | Per Capita Income | Ward | **5.57%** | **5:** <₹4 lakh; **4:** ₹4–5 lakh; **3:** ₹5–6 lakh; **2:** ₹6–8 lakh; **1:** >₹8 lakh | Inverse scoring: lower income is treated as a potential indicator of lower recovery capacity. |
| `GDP` | Gross District Domestic Product | Ward | **5.57%** | **5:** >₹200K crore; **4:** ₹150K–200K crore; **3:** ₹100K–150K crore; **2:** ₹80K–100K crore; **1:** <₹80K crore | Represents the concentration of economic assets potentially exposed to damage. |
| `LST` | Land Surface Temperature (°C) | 30 m | **11.82%** | **1:** <33°C; **2:** 33–37°C; **3:** 37–41°C; **4:** 41–45°C; **5:** >45°C | Identifies hotter surfaces where green infrastructure may provide additional cooling benefits. |
| `TRN` | Transit Kernel Density | 30 m | **9.91%** | **1:** <5; **2:** 5–10; **3:** 10–20; **4:** 20–30; **5:** >30 | Represents transport-network concentration and potential disruption exposure. |

### 🛠️ AHP 3: Feasibility for Nature-Based Interventions (Macro Weight = 25%)

*Where could green infrastructure be physically and practically implemented?*

| Layer Code | Full Criteria Name | Spatial Resolution | Default Weight | Reclassification Logic (1–5) | Policy / Engineering Justification |
|---|---|---:|---:|---|---|
| `OPS` | Proximity to Public Open Spaces | 30 m | **14.74%** | **5:** 0–100 m; **4:** 100–300 m; **3:** 300–600 m; **2:** 600–1,000 m; **1:** >1,000 m | Inverse distance scoring prioritizes areas near public open space that may provide intervention sites. |
| `PRK` | Proximity to Urban Parks | 30 m | **11.71%** | **5:** 0–100 m; **4:** 100–300 m; **3:** 300–600 m; **2:** 600–1,000 m; **1:** >1,000 m | Parkland may offer space for rain gardens and retention features, subject to site assessment. |
| `DRN` | Proximity to Drainage Channels / Nalas | 30 m | **18.26%** | **5:** 0–50 m; **4:** 50–150 m; **3:** 150–300 m; **2:** 300–600 m; **1:** >600 m | Highlights locations near drainage corridors where runoff interception may be possible. |
| `PRV` | Permeable Surface Footprint | 10 m | **20.64%** | **5:** Pervious soil/vegetation; **1:** impervious concrete | Pervious surfaces may require less demolition before infiltration-based interventions can be installed. |
| `SLP` | Terrain Slope Suitability Filter | 30 m | **16.40%** | **5:** 0–2°; **4:** 2–5°; **3:** 5–10°; **2:** 10–15°; **1:** >15° | Gentle slopes are generally more suitable for some bioretention features, subject to engineering design. |
| `HSG` | Hydrologic Soil Groups (A–D) | 30 m | **18.26%** | **5:** Class A; **4:** Class B; **2:** Class C; **1:** Class D | USDA hydrologic soil groups provide an indication of relative infiltration potential. |

---

<a name="ahp-metrics"></a>
## 🧮 5. AHP Mathematical Grounding & Consistency Metrics

Each pairwise comparison matrix was evaluated using the **principal eigenvector method**.

### Mathematical formulation

$$
\mathbf{A}\mathbf{w} = \lambda_{\max}\mathbf{w}
$$

$$
CI = \frac{\lambda_{\max} - n}{n - 1}
$$

$$
CR = \frac{CI}{RI}
$$

Here, $n$ is the matrix dimension, $CI$ is the Consistency Index, $RI$ is the Random Index, and $CR$ is the Consistency Ratio. A pairwise comparison matrix is generally considered acceptably consistent when $CR < 0.10$.

### Calculated verification results

| AHP Dimension Matrix | Dimension (n) | $\lambda_{\max}$ | CI | CR Score | Status |
|---|---:|---:|---:|---:|---|
| AHP 1: Hazard Subsystem | 7 | 7.087801 | 0.01463 | 0.011086 | ✅ Passed |
| AHP 2: Vulnerability | 11 | 11.145052 | 0.01451 | 0.009606 | ✅ Passed |
| AHP 3: Feasibility | 6 | 6.109668 | 0.02193 | 0.017688 | ✅ Passed |

> **Result:** All three matrices have reported consistency ratios below 0.02, well below the commonly used threshold of 0.10. This indicates that the pairwise comparisons are acceptably consistent.

---

<a name="web-app"></a>
## 🖥️ 6. Interactive Web App Features

The standalone **Google Earth Engine web application** provides an interactive experience for judges, city officials, and the public.

- **Live multi-tier sliders:** Includes 24 individual sub-criteria sliders and 3 macro-category sliders, allowing users to test alternative weighting scenarios.
- **Real-time validation:** Checks that each category's weights sum to \(1.000\) or \(100\%\). The **Run Analysis** button is disabled when the weights are unbalanced, with a status message explaining the issue.
- **Dynamic min-max normalization:** Rescales the output raster between 0 and 1:

  $$
  NBCRPI_{\text{Normalized}} =
  \frac{Pixel_{\text{Raw}}-Pixel_{\min}}
  {Pixel_{\max}-Pixel_{\min}}
  $$

- **On-the-fly GeoTIFF downloads:** Provides browser download links for four output rasters: `AHP1_Hazard`, `AHP2_Vulnerability`, `AHP3_Feasibility`, and `NBCRPI_Master_Index`.
- **Clean spatial boundaries:** Applies a master spatial mask to reduce buffer-edge artifacts and produce cleaner map boundaries over Hyderabad.

---

<a name="sustainability"></a>
## 🏛️ 7. Sustainability, Adoption & Policy Integration

For the tool to create lasting value, it needs to fit local planning and governance workflows.

1. **Integration with GHMC and HMDA:** Geo-AHP produces spatial priority classes that can help authorities identify wards for further assessment of rain gardens, bioswales, and other interventions.
2. **Telangana WALTA Act context:** The workflow considers proximity to surface waterbodies and potential buffer zones. Any regulatory application should be checked against the current Act, rules, and local requirements.
3. **Potential hosting on India Observatory:** The workflow uses open datasets and geospatial tools, making it a candidate for wider public access through a suitable hosting platform.
4. **Scalability:** Since the workflow runs in Google Earth Engine, it can potentially be adapted to other cities, such as Warangal, Visakhapatnam, or Bengaluru, by updating the study-area boundary and checking data availability and model assumptions.

---

<a name="team-learnings"></a>
## 💡 8. Team Learnings & Key Insights

- **Move beyond raw risk mapping:** A key insight from Code4Nature was the shift from asking “where might flooding occur?” to also asking “where could green infrastructure be feasible?” Combining hazard information with intervention feasibility can make the results more useful for urban planning.
- **Curve Number modeling and rainfall:** Accounting for soil and land-cover characteristics through the USDA SCS Curve Number method can provide more information about runoff generation than rainfall data alone. Results still depend on the quality of the inputs and assumptions.
- **Cloud processing improves access:** Google Earth Engine reduces the need for high-performance local hardware and supports geospatial analysis across large raster datasets.

---

<a name="licensing"></a>
## ⚖️ 9. Open Source Licensing & Data Attribution

### Licensing terms

This repository and its accompanying code, scripts, configuration files, and documentation are intended to be licensed under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license. Review the repository's license file and confirm that this license is appropriate for the software and third-party materials included. FES and the India Observatory may host, modify, and distribute the tool subject to the applicable permissions and license terms.

### Open dataset attributions

- **Copernicus DEM (GLO-30):** European Space Agency (ESA) / Copernicus Programme
- **Sentinel-2 L2A imagery:** European Space Agency (ESA), Copernicus Sentinel data
- **WorldPop density:** WorldPop Project, University of Southampton
- **CHIRPS rainfall:** Climate Hazards Center, University of California, Santa Barbara
- **JRC Global Surface Water:** European Commission Joint Research Centre
- **OpenLandMap soil texture:** ISRIC – World Soil Information
- **OpenStreetMap data:** © OpenStreetMap contributors, licensed under the ODbL
- **Google Open Buildings V3:** Google Research

---

<div align="center">

### 🌿 CODE4NATURE CHALLENGE 2026 — TEAM TERRASENSE 🌿

*Building resilient, water-sensitive cities through open data and nature-based solutions.*

</div>
