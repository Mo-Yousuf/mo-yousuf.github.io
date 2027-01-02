---
hide:
  - navigation
---

# Can Free Data Show Where Beledweyne Will Flood?

*Personal project, Shabelle River, Somalia, 2026*

Beledweyne (Belet Weyne) floods again and again, but flood maps for planning are scarce. This study built a flood hazard map
from free global data, then tested it against five real floods seen by satellite.

![Two maps of the same area around Beledweyne. The first shows the land flooded in November 2023, a wide band along the river covering the town. The second shows flood hazard in five classes, highest along the river and across the flat plain.](../assets/images/beledweyne-flood-hazard.png)

*Left: flooded land from Sentinel-2 and UNOSAT. The straight edges north and south of the town mark the area UNOSAT mapped
in finer detail. Right: the hazard map.*

<div class="key-numbers" markdown>
<div markdown>**174 km²**
flooded in November 2023</div>
<div markdown>**81%**
of that flood fell in the two highest hazard classes</div>
<div markdown>**39,150**
buildings in floodwater, counted by UNOSAT</div>
<div markdown>**5**
floods used to test the map, 2018 – 2023</div>
</div>

## The Problem

Rain in the Ethiopian highlands raises the Shabelle twice a year, and the land around Beledweyne is very flat. The November 2023
flood [displaced about 250,000 people](https://earthobservatory.nasa.gov/images/152108/devastating-flooding-in-east-africa).
Detailed flood models need survey and river data that are hard to get here. A common alternative is to score the land on
a few factors and weight them by judgement, but such maps are rarely checked against real floods.

## Results

- **The map separates wet land from dry.** A flooded place scored higher than a dry one 88% of the time, for the 2023 flood
  and on average for the four earlier floods.
- **The higher the class, the more land flooded.** None of the "very low" class flooded in November 2023, against 83% of "very high".
- **Height above the river matters more than distance from it.** Water spread several kilometres across ground less than a
  metre above river level.
- **A method copied from another place needs adjusting.** The original class limits, set for Toronto, put 96% of this flat area in a
  single slope class.

| Hazard class | Area | Share flooded, November 2023 |
|---|---|---|
| Very high | 14 km² | 83% |
| High | 257 km² | 51% |
| Medium | 238 km² | 13% |
| Low | 117 km² | 1% |
| Very low | 112 km² | 0% |

### The same land floods each time

![Five small maps of flooded land on 14 May 2018, 30 October 2019, 21 May 2020, 18 May 2023 and 14 November 2023, showing a very similar pattern](../assets/images/beledweyne-five-floods.png)

*Five floods mapped the same way with Sentinel-1 radar. Radar misses water between buildings, so the town looks dry and the
areas are smaller than the 174 km² above.*

### Where people and buildings are most at risk

![Map of flood risk in five classes around Beledweyne town, highest in the built-up area, beside a bar chart: 67 percent of flooded buildings were in the very high risk class and 26 percent in the high class](../assets/images/beledweyne-risk.png)

*Risk combines the hazard map with population and land cover.*

The two highest risk classes cover 107 km² and held 93% of the flooded buildings. Part of this is expected, because the risk
map gives built-up land a higher score. The hazard map alone placed 82% of them in its two highest classes.

## Data

- **Terrain:** Copernicus 30 m elevation model and height above the nearest drainage
- **River, land cover and soil:** OpenStreetMap, ESA WorldCover 2021 and SoilGrids
- **Floods:** Sentinel-1 and Sentinel-2 images, and UNOSAT maps of flood extent and affected buildings
- **Population:** Global Human Settlement Layer and WorldPop

## Method

1. **Scored** each 10 m cell from 1 to 5 on four factors: height above drainage, slope, distance to the river and runoff potential.
2. **Weighted** the factors with the Analytic Hierarchy Process, giving most weight to height above drainage (42%).
3. **Mapped** the floods of May 2018, October 2019, May 2020, May 2023 and November 2023 from satellite images.
4. **Tested** the hazard map, and four other ways of weighting it, against each flood.
5. **Combined** hazard with population and land cover to map risk.

## Limitations

- **The map shows too much land as high hazard.** About 47% of the land in the two highest classes stayed dry in November 2023.
- **The expert weights were not the best option.** Equal weights scored slightly higher (89%), and weights fitted to the 2023
  flood higher still (91%).
- **The next flood will be the first fully independent test,** because the final weighting was chosen after seeing these results.
- Radar found only 53 – 62% of the water visible in optical images taken 1 to 4 days apart.
- The elevation model includes buildings and trees, which makes the town look higher than it is.
- This is a research map. It does not show flood depth, and is not a warning service or a substitute for a local survey.

## Related

[The Juba and Shabelle: Catchments and Floods](juba-shabelle-flood-watch.md) maps the land upstream of the town, and shows
daily river levels at Belet Weyne and four other gauges.

## Tools

`Python` `Google Earth Engine` `Sentinel-1` `Sentinel-2` `Rasterio` `GeoPandas` `AHP`

## Credit

Flood extent and affected buildings for November 2023: UNOSAT (product FL20231105SOM). Contains modified Copernicus Sentinel data.
River lines © OpenStreetMap contributors. The method is adapted from Rincón, Khan and Armenakis (2018),
[*Flood Risk Mapping Using GIS and Multi-Criteria Analysis: A Greater Toronto Area Case Study*](https://doi.org/10.3390/geosciences8080275),
Geosciences 8(8), 275.

[Back to Projects](index.md){ .md-button }
