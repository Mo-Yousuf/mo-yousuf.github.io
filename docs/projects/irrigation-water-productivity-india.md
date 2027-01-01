---
hide:
  - navigation
---

# Irrigation Performance and Water Productivity in India

*Remote sensing project, 2025 · Narayanpur Left Bank Canal, Karnataka*

How well is irrigation water shared between fields, and how much crop does it produce? Satellite data were used to check a
1,500-hectare part of a large canal scheme in 20 m detail, without any ground measurements.

![Two maps of the study area. The first shows paddy rice covering most of the area, with cotton in the centre and east. The second shows seasonal water use in five classes.](../assets/images/karnataka-crops-water.png)

*Crops, and the water used by crops and soil from 1 July 2019 to 15 January 2020.*

<div class="key-numbers" markdown>
<div markdown>**70%**
of the paddy water requirement was met</div>
<div markdown>**+1.1 t/ha**
possible paddy yield gain</div>
<div markdown>**+0.6 t/ha**
possible cotton yield gain</div>
<div markdown>**2×**
as much paddy as cotton per cubic metre of water</div>
</div>

## The Problem

The Narayanpur Left Bank Canal serves about 450,000 hectares in the Krishna River basin. Managers need to know
which fields get too little water and which use it well. Measuring this on the ground across a whole scheme is slow and expensive.

## Results

- **Water was shared fairly, with room to improve.** Water use varied by about 20% across the land under each crop, which counts as
  "fair" uniformity.
- **Paddy fields looked short of water.** On average they received 70% of their estimated requirement, and a third
  received less than 65%. Cotton met its requirement on average.
- **Yields could rise.** Bringing the average field up to the level of the best 10% would add about 1.1 t/ha for
  paddy and 0.6 t/ha for cotton.
- **High production and efficient water use rarely went together.** Only 2% of the paddy area and 0.4% of the cotton area met the
  targets for both.

| Seasonal average | Paddy | Cotton |
|---|---|---|
| Water used (evapotranspiration) | 563 mm | 616 mm |
| Estimated yield | 3.4 t/ha | 1.9 t/ha |
| Crop per cubic metre of water | 0.60 kg | 0.30 kg |
| Variation in water use | 19% | 21% |
| Water requirement met | 70% | 101% |

![Map of paddy fields by share of water requirement met, from below 50 percent to above 80 percent](../assets/images/karnataka-adequacy.png)

*Dark orange fields received the smallest share of their water requirement.*

![Maps of estimated yield for paddy and cotton in five classes each](../assets/images/karnataka-yield.png)

*Estimated yield for each crop. The two maps use different scales.*

## Data

- **Water use and biomass:** 20 m maps from pyWaPOR, the open-source version of FAO's WaPOR model
- **Rainfall and reference evapotranspiration:** WaPOR v3
- **Crop type map:** supplied by IHE Delft, classified with Random Forest from Sentinel-1 and Sentinel-2 images
- **Crop coefficients:** FAO

## Method

1. **Crop types:** used the crop map to separate paddy rice (915 ha) from cotton (353 ha).
2. **Water use:** added up evapotranspiration and biomass over the kharif (monsoon) season.
3. **Irrigation performance:** measured how evenly water was used, and how much of each crop's water requirement was met.
4. **Water productivity:** estimated yield from biomass, then divided it by the water used.
5. **Gaps:** compared every field with the best 10% for the same crop.

In a separate individual study, I ran the pyWaPOR model myself to map evapotranspiration, soil moisture and biomass
growth in the same area for October 2023.

## Limitations

- There were no field measurements, so yields and water use are model estimates and not checked against harvests.
- The same 199-day season was used for both crops, although paddy usually grows for about 150 days and cotton for 185.
  This probably makes the paddy shortage look larger than it was.
- Some cotton fields show more than 100% of their requirement, which points to waterlogging or errors in the estimates.
- Errors in the crop map carry through to every result.

## Why It Matters for Somalia

The method needs only free satellite data, so it could be used to monitor irrigation along the Juba and Shabelle, where
field data are scarce.

## Tools

`Python` `pyWaPOR` `WaPOR v3` `QGIS` `Sentinel-1` `Sentinel-2`

## Credit

Carried out with three fellow students during my MSc at IHE Delft. The maps on this page were redrawn from the project's
results. Background on the canal scheme: Karimi and Pareeth (2020), *Remote Sensing Based Water Productivity Assessment, NLBC,
Karnataka, India*, IHE Delft.

[Back to Projects](index.md){ .md-button }
