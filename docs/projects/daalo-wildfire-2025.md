---
hide:
  - navigation
---

# Daalo Forest Wildfire, 2025

*Personal project · Sanaag, Somaliland*

Mapping where the June – July 2025 wildfire burned in the Daalo forest, and how severely, with Sentinel-2 images.

[![Four maps: vegetation index before and after the fire, burn index change and burn severity classes](../assets/images/daalo-severity.png)](../assets/images/daalo-severity.png)

*Burn index before and after the fire, the change between them, and burn severity classes. Select the image to enlarge it.*

## The Problem

Fire reached the Daalo forest around 30 June 2025, with a second active fire detected on 3 July. Early field
estimates gave a total burned area, but not a map of where the damage was or how severe it was.

## Data

- **Sentinel-2:** surface reflectance at 20 m, before (15 April – 27 June) and after (2 July – 1 August) the fire
- **FIRMS:** active fire detections, for the date and location
- **MODIS MCD64A1 and Hansen Global Forest Change:** independent comparisons

## Method

1. Removed cloudy pixels and built median images for the periods before and after the fire.
2. Calculated the change in the Normalized Burn Ratio (dNBR) and in vegetation greenness (NDVI).
3. Corrected for normal seasonal change with an unburned control area.
4. Removed small isolated patches and classified the rest into USGS severity classes.

[![Four maps: NDVI before and after the fire, NDVI change, and the burned area with MODIS and FIRMS detections](../assets/images/daalo-ndvi.png)](../assets/images/daalo-ndvi.png)

## Results

The analysis mapped about **173 hectares** as burned, inside a study area of about 73 km². No pixels were wrongly
flagged in the 3,612 ha control area.

| Severity | Area (ha) |
|---|---|
| Low | 110 |
| Moderate-low | 22 |
| Moderate-high | 25 |
| High | 16 |

The largest burn scar covers 83 ha, next to the first FIRMS detection on 30 June.

## How Certain Is the Area?

Different sources give very different totals:

| Source | Burned area (ha) |
|---|---|
| Sentinel-2, this analysis | 173 |
| MODIS burned area (500 m) | 366 |
| Hansen forest loss, 2025 (trees only) | 88 |
| Field report, July 2025 | about 1,400 |

The field report covers the wider Daallo and Haleena mountains, while this analysis covers only the mapped study area.
Light burns under trees and quick regrowth can also be missed from space. The satellite figure is best read as
the clearly visible damage in the study area, not the total for the whole event.

## Tools

`Google Earth Engine` `Sentinel-2` `Python` `Xarray` `geemap`

*Method developed from training in climate and hazard analysis with Earth Engine and Python.*

[Back to Projects](index.md){ .md-button }
