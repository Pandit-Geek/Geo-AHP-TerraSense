<!-- ========================================================================= -->
<!-- HEADER & BADGES                                                           -->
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

```text
[Flood Hazard]  (45%) ──┐
                        ├──> [Multi-Criteria AHP Engine] ──> [Min-Max Normalization] ──> [NBCRPI Priority Map]
[Vulnerability] (30%) ──┤                                      (0 = Low, 1 = High)         (Zoning Guidelines)
                        │
[Feasibility]   (25%) ──┘