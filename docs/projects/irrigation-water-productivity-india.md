---
hide:
  - navigation
---

# Crop Type Mapping, Irrigation Performance and Water Productivity in India

*Remote sensing project, 2025 · Narayanpur Left Bank Canal, Karnataka*

Which crops grow where, do they get enough water, and how much do they produce with it? This project answers the three
questions in turn for a 1,500-hectare part of a large canal scheme, using satellite data in 20 m detail.

![Map of crop types in the study area in seven classes, beside a bar chart of their areas: paddy rice 915 hectares, cotton 353, red gram 146, other crops 67, shrubland 15, built-up 11 and water under 1](../assets/images/karnataka-crop-types.png)

*Crop types in the 2019 kharif (monsoon) season.*

<div class="key-numbers" markdown>
<div markdown>**84%**
of the area was paddy or cotton</div>
<div markdown>**70%**
of the paddy water requirement was met</div>
<div markdown>**+1.1 t/ha**
possible paddy yield gain</div>
<div markdown>**2×**
as much paddy as cotton per cubic metre of water</div>
</div>

## The Problem

The Narayanpur Left Bank Canal serves about 450,000 hectares in the Krishna River basin. Managers need to know
which fields get too little water and which use it well. Measuring this on the ground across a whole scheme is slow and expensive.

## 1. Crop Type Mapping

**Which crops grow where?** Paddy rice covered 61% of the area, cotton 23% and red gram (pigeon pea) 10%. Paddy fills the
north and west, while cotton and red gram are mixed in smaller fields in the centre and east.

I classified the crops in Google Earth Engine, using field points and a script from IHE Delft.

- **Images:** monthly Sentinel-1 radar for July to December 2019, and cloud-free Sentinel-2 images for November and December.
  Radar sees through the monsoon clouds that hide the early season from optical satellites.
- **Classification:** a Random Forest model, trained on the field points, with 30% of the points kept aside for testing
- **Comparison:** my map agrees with IHE Delft's own crop map on 85% of the study area. Most differences are between cotton and
  red gram. This compares two maps and is not a measure of accuracy.
- **Use:** the paddy and cotton areas were carried into the next two parts

## 2. Irrigation Performance

**Do the crops get enough water, and is it shared fairly?**

![Two maps. The first shows seasonal water use in five classes. The second shows paddy fields by share of water requirement met, from below 50 percent to above 80 percent.](../assets/images/karnataka-performance.png)

*Left: water used by crops and soil from 1 July 2019 to 15 January 2020. Right: dark orange paddy fields received the smallest
share of their water requirement.*

| Indicator | What it shows | Paddy | Cotton |
|---|---|---|---|
| Uniformity | Variation in water use between fields (lower is better) | 19% | 21% |
| Adequacy | Share of the water requirement that was met | 70% | 101% |
| Beneficial fraction | Share of water used by the plants, not lost from soil and leaves | 78% | 80% |
| Relative water deficit | Gap to the best-supplied fields | 23% | 24% |

- **Water was shared fairly, with room to improve.** A variation of 10 to 25% counts as "fair".
- **Paddy fields looked short of water.** A third received less than 65% of their estimated requirement.
- **Most water went to crop growth.** About four fifths passed through the plants.

## 3. Water Productivity

**How much crop does each cubic metre of water produce?**

![Maps of estimated yield for paddy and cotton in five classes each](../assets/images/karnataka-yield.png)

*Estimated yield for each crop. The two maps use different scales.*

| Seasonal average | Paddy | Cotton |
|---|---|---|
| Water used (evapotranspiration) | 563 mm | 616 mm |
| Estimated yield | 3.4 t/ha | 1.9 t/ha |
| Crop per cubic metre of water | 0.60 kg | 0.30 kg |
| Possible yield gain | 1.1 t/ha | 0.6 t/ha |

- **Yields could rise.** The possible gain is the gap between the average field and the best 10% for the same crop.
- **High production and efficient water use rarely went together.** Only 2% of the paddy area and 0.4% of the cotton area met the
  targets for both.

## Data

- **Crop type map:** my own classification of Sentinel-1 and Sentinel-2 images, trained on field points supplied by IHE Delft
- **Water use and biomass:** 20 m maps from pyWaPOR, the open-source version of FAO's WaPOR model
- **Rainfall and reference evapotranspiration:** WaPOR v3
- **Crop coefficients:** FAO

In a separate individual study, I ran the pyWaPOR model myself to map evapotranspiration, soil moisture and biomass
growth in the same area for October 2023.

## Limitations

- There were no field measurements, so yields and water use are model estimates and not checked against harvests.
- The same 199-day season was used for both crops, although paddy usually grows for about 150 days and cotton for 185.
  This probably makes the paddy shortage look larger than it was.
- Some cotton fields show more than 100% of their requirement, which points to waterlogging or errors in the estimates.
- Errors in the crop map carry through to every result. I do not have a saved accuracy figure for my map. For reference, IHE
  Delft's 2020 map of the whole scheme, made with a similar method, reached 86% (Karimi and Pareeth, 2020).

## Why It Matters for Somalia

The method needs only free satellite data, so it could be used to monitor irrigation along the Juba and Shabelle, where
field data are scarce.

## Tools

`Python` `Google Earth Engine` `Random Forest` `pyWaPOR` `WaPOR v3` `QGIS` `Sentinel-1` `Sentinel-2`

## Credit

Carried out with three fellow students during my MSc at IHE Delft. The maps on this page were redrawn from the project's
results. Background on the canal scheme: Karimi and Pareeth (2020), *Remote Sensing Based Water Productivity Assessment, NLBC,
Karnataka, India*, IHE Delft.

[Back to Projects](index.md){ .md-button }
