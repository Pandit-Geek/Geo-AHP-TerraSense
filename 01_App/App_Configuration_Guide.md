# 🌐 GEE Web App Configuration & Deployment Guide

## 📌 Overview
The **NBCR Master Dashboard** (`NBCR_Master_Dashboard.js`) is a self-contained Google Earth Engine (GEE) JavaScript application designed to provide interactive multi-criteria evaluation for Nature-Based Solutions (NbS) across the Greater Hyderabad Municipal Corporation (GHMC).

---

## 🚀 How to Run the App in Google Earth Engine

### Option 1: Live Public Deployment (Recommended)
You can directly access the production deployment without any code execution:
🔗 **[Live GEE App Link](https://geejavascriptcode.users.earthengine.app/view/terrasense-nbcr)**

### Option 2: Running via GEE Code Editor
If you want to inspect or modify the source code:
1. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Create a new script in your repository workspace.
3. Open `01_App/NBCR_Master_Dashboard.js` from this repository, copy the entire script, and paste it into the editor.
4. Ensure the underlying asset folders have public read permissions:
   - `users/geejavascriptcode/AHP1_HZD`
   - `users/geejavascriptcode/AHP2_VUL`
   - `users/geejavascriptcode/AHP3_FSB`
5. Click **Run** at the top of the editor.

---

## 🎛️ User Interface & Dashboard Features

1. **Macro-Category Weighting Sliders:**
   - **Hazard & Hydrologic Pressure:** Default 45% (0.45)
   - **Socio-Economic Exposure:** Default 30% (0.30)
   - **NbS Feasibility:** Default 25% (0.25)
   - *Sum must strictly equal 1.000 for analysis to execute.*

2. **Sub-Criteria Dynamic Weights:**
   - Sliders allow micro-adjustments for all 24 individual criteria across the 3 subsystems.
   - Built-in real-time validation highlights uncalibrated sums in red and enables the "Run Analysis" button only when the weights are normalized to 1.0.

3. **Dynamic Min-Max Normalization:**
   - Rescales composite priority values dynamically across the study boundary:
     $$\text{NBCRPI} = \frac{\text{Pixel} - \text{Pixel}_{\min}}{\text{Pixel}_{\max} - \text{Pixel}_{\min}}$$

4. **On-the-Fly GeoTIFF Export:**
   - Direct download URLs generate in the UI panel for browser-based retrieval of individual hazard, vulnerability, feasibility, and composite index rasters.