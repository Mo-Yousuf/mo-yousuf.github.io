---
hide:
  - navigation
---

# Usable Groundwater Potential of Somaliland

*RUM Consulting Engineers, 2026*

A national map, at 30 m resolution, of where boreholes are likely to give enough water of acceptable quality.

<link rel="stylesheet" href="../../assets/leaflet/leaflet.css">
<div id="gw-map" data-base="../../assets/maps/">Loading the interactive map. If it does not appear, open the printable map below.</div>
<div class="gw-controls"><label>Map layer opacity <input id="gw-opacity" type="range" min="0" max="100" value="80"></label></div>
<script src="../../assets/leaflet/leaflet.js"></script>
<script src="../../assets/maps/groundwater-map.js"></script>

*Click anywhere on the map to see the district and its class, and switch between the two models at the top right.
Simplified from 30 m to about 300 m for the web, so not for choosing drilling sites.*

??? note "Printable map"
    ![Map of usable groundwater potential in Somaliland in five classes, from very low to very high. The high classes are concentrated in the west and centre.](../assets/images/groundwater-potential-map.png)

    *Usable groundwater potential from the expert-weighted (AHP) model.*

## The Problem

Groundwater is the main perennial source of water in Somaliland. Drilling is expensive, and failed or brackish
boreholes are common. Most potential maps show where water may exist, not whether it is usable. This study
targets usable water: a yield of at least 5 m³/h with an electrical conductivity of 3,000 µS/cm or less.

## Data

- **Boreholes:** 719 unique boreholes from four surveys (2014 – 2022)
- **Terrain:** Copernicus GLO-30 elevation model
- **Rainfall:** CHIRPS, 1991 – 2020
- **Land cover and soil:** ESA WorldCover 2021 and OpenLandMap
- **Hydrogeology:** FAO SWALIM aquifer and fault maps

## Method

1. Cleaned and merged the borehole records, then split them into training and test sets by 25 km blocks.
2. Built eleven factors on a 30 m grid, covering hydrogeology, terrain, climate, soil and land cover.
3. Combined them with expert weights (Analytic Hierarchy Process) and data-driven weights (Frequency Ratio and
   Statistical Index).
4. Validated each model on boreholes that were never used to build it.

??? note "Workflow diagram"
    ![Workflow from data and pre-processing through modelling and validation to outputs](../assets/images/groundwater-workflow.png)

## Results

- **About 29% of Somaliland** (50,000 km²) has high or very high usable potential. The highest shares are in
  Maroodi Jeeh (59%), Togdheer (48%) and Saahil (45%).
  These figures are from the expert-weighted model. The data-driven model is more cautious, at about 12% of the country.
- **Surface geology is misleading at drilling depth.** The median borehole is 140 m deep, so scoring the aquifer
  that boreholes actually reach improved the expert model.
- **Water levels are falling.** Boreholes revisited between 2014 and 2022 show a median decline of about 8 m.
- **446 settlements** are more than 5 km from a recorded water source and lie in areas of high usable potential.

![Validation charts comparing five models on test boreholes](../assets/images/groundwater-validation.png)

*Of the two final models for usable water, the data-driven Frequency Ratio model performed better (prediction-rate AUC 0.83) than the expert-weighted model (0.72).*

## Limitations

The models are good at narrowing down where to look, but only moderately able to separate usable from unusable
boreholes (ROC AUC about 0.6). Salinity changes over short distances and is hard to map. The map supports planning
and does not replace hydrogeological and geophysical surveys before drilling. Boundaries shown do not imply any
opinion on legal status.

## Tools

`Python` `Google Earth Engine` `GIS` `Kriging` `AHP` `Frequency Ratio`

[Back to Projects](index.md){ .md-button }
