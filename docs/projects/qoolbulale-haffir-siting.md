---
hide:
  - navigation
---

# Where Should Qoolbulale's Next Haffir Go?

*Personal project, Maroodi Jeeh, Somaliland, 2026 · Desk study, field checks pending*

Choosing a site for a second haffir (an excavated rainwater reservoir), and testing how reliably it would hold water
through the dry season.

![Suitability map of 30 by 30 km around Qoolbulale, with the existing haffir and shortlisted sites](../assets/images/qoolbulale-suitability.png)

*Suitability for a new haffir. The five V sites are within 5 km of the village, and Site 2 is V2.*

## The Problem

Qoolbulale has one haffir, which sits inside the seasonal river channel (togga). Floods and sediment enter it directly.
The question was where a second one could go so that it adds water, stays out of the flood path and is still within
reach of the village.

## Data

- **Terrain:** Copernicus GLO-30 elevation model
- **Land cover and soil:** ESA WorldCover 2021 and SoilGrids 2.0
- **Rainfall:** CHIRPS, 1981 – 2025, adjusted for heavy rain with IMERG
- **Evaporation:** ERA5-Land
- **Villages, roads and ponds:** OpenStreetMap

## Method

1. Mapped the drainage network and the catchment of each site.
2. Scored every 30 m cell on eight criteria, including soil, slope, runoff and distance to the village.
3. Weighted the criteria with the Analytic Hierarchy Process (consistency ratio 0.011) and excluded unsuitable land.
4. Estimated design floods and daily inflow with HEC-HMS.
5. Simulated 24 pit sizes day by day over 45 years.

## Results

**Site 2 is the recommended location.** It breaks none of the exclusion rules, and stayed in the top three of the five
village sites under all five weightings tested.

| | Existing haffir | Site 2 |
|---|---|---|
| Suitability score (1 – 5) | 3.41 | 4.57 |
| Position | In the channel | 108 m from the channel |
| Catchment | 7.75 km² | 7.70 km², separate |
| Distance to village | 0.3 km | 3.3 km |
| 50-year flood | 28 m³/s | 27 m³/s |

![The two catchments lie side by side without overlapping](../assets/images/qoolbulale-catchments.png)

*Site 2 has its own catchment, so it would not take water from the existing haffir.*

**A bigger pit is not always better.** The best 4 m deep option at Site 2 holds about 30,000 m³ and meets full demand on
about 70% of dry-season days. Beyond that size the pit fills less often and loses more to evaporation.

![Dry-season reliability and evaporation share for pits of different volume and depth](../assets/images/qoolbulale-reliability.png)

*Reliability levels off as the pit grows. None of the options at Site 2 reaches the 80% target.*

**Lining helps most.** Of the changes tested, lining the pit was the only one that brought dry-season reliability to 80%.

## Limitations

- This is a desk study. Soil pits, infiltration tests, a survey and community consultation come before any design.
- The ground is so flat that the catchment area depends on how the elevation data are processed. An alternative method
  gave only 0.3 – 1.8 km², so the catchment boundary must be surveyed.
- Water demand uses guideline values (500 people and their livestock), not a count from the village.

## Tools

`Python` `QGIS` `AHP` `HEC-HMS` `CHIRPS` `Water balance`

[Back to Projects](index.md){ .md-button }
