---
hide:
  - navigation
---

# How Big a Flood Must the Darar Weyne Sand Dam Pass?

*RUM Consulting Engineers, 2026 · Draft for review*

An independent flood and water check for a proposed sand dam in Maroodi Jeeh, Somaliland.

![Watershed of the Darar Weyne dam site, 109 square kilometres, with five subbasins and the river network](../assets/images/darar-weyne-watershed.png)

*The 109 km² watershed that drains to the proposed dam.*

## The Problem

A sand dam is a low wall across a sandy riverbed. Sand builds up behind it and stores water that is shaded from the sun.
If the spillway is too small, floods go around the ends of the dam and wash the banks away. The river has no flow
measurements, so the design flood has to be estimated from rainfall and terrain.

## Data

- **Rain gauge:** Hargeisa, 19 complete years between 2005 and 2024
- **Satellite rainfall:** CHIRPS v3, 1998 – 2025
- **Terrain:** Copernicus GLO-30 elevation model
- **Land cover and soil:** global maps, used to estimate the Curve Number

## Method

1. Delineated the watershed and its five subbasins.
2. Estimated rare storms from the yearly maximum rainfall at the gauge.
3. Modelled floods for return periods of 2 to 100 years in HEC-HMS.
4. Repeated the 50-year flood with other reasonable assumptions, to see how much the answer moves.
5. Estimated yearly runoff and the water the sand can hold.

## Results

**Satellite rainfall alone would underestimate the storms.** The yearly maximum at the gauge is on average 2.2 times the
satellite value, so the gauge was used for the design.

![Heavy rainfall at the Hargeisa gauge against return period, with fitted curves and 90 percent range](../assets/images/darar-weyne-rainfall.png)

*The 50-year storm is about 128 mm in 24 hours.*

**The 50-year flood is about 520 m³/s, but uncertain.**

![Design flood hydrographs for return periods from 2 to 100 years](../assets/images/darar-weyne-floods.png)

*Left: response of the watershed to 1 mm of runoff. Right: design floods.*

| Assumption for the 50-year flood | Peak flow |
|---|---|
| **Design value** | **522 m³/s** |
| Dry soil before the storm | 345 m³/s |
| Slower watershed response | 370 m³/s |
| Wet soil before the storm | 611 m³/s |
| Five subbasins, fast river flow | 671 m³/s |

How fast the watershed responds matters as much as the rain, and it has not been measured. Flood marks and residents'
memories of the highest flood are the most useful evidence to collect next.

**Water supply is limited by the sand, not by the river.** About 3.4 million m³ runs past the site in an average year.
The sand would hold about 2,850 m³ of usable water at a time, plus what flows in from upstream through the riverbed.

## Limitations

- The flood is modelled, not measured, and the soil values come from global maps.
- The gauge is about 25 km away, and 19 years is short for estimating a 50-year storm.
- The water yield needs a pumping test before it is promised to the community.

## Tools

`HEC-HMS` `Python` `Flood frequency` `Curve Number` `CHIRPS` `GIS`

[Back to Projects](index.md){ .md-button }
