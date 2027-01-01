---
hide:
  - navigation
---

# Irrigation Performance in Karnataka, India

*Remote sensing project, 2025 · Narayanpur Left Bank Canal, Karnataka*

**Three linked projects:** [1. Crop Type Mapping](crop-type-mapping-india.md) → **2. Irrigation Performance** → [3. Water Productivity](irrigation-water-productivity-india.md)

Do the crops get enough water, and is it shared fairly? Satellite estimates of water use were compared with what each crop needed,
field by field.

![Two maps. The first shows seasonal water use in five classes. The second shows paddy fields by share of water requirement met, from below 50 percent to above 80 percent.](../assets/images/karnataka-performance.png)

*Left: water used by crops and soil from 1 July 2019 to 15 January 2020. Right: dark orange paddy fields received the smallest
share of their water requirement.*

<div class="key-numbers" markdown>
<div markdown>**70%**
of the paddy water requirement was met</div>
<div markdown>**1 in 3**
paddy fields received less than 65%</div>
<div markdown>**19 – 21%**
variation in water use within each crop</div>
<div markdown>**78 – 80%**
of water passed through the plants</div>
</div>

## The Problem

The canal serves about 450,000 hectares in the Krishna River basin. Managers need to know which fields get too little water, and
measuring this on the ground across a whole scheme is slow and expensive.

## Results

| Indicator | What it shows | Paddy | Cotton |
|---|---|---|---|
| Uniformity | Variation in water use between fields (lower is better) | 19% | 21% |
| Adequacy | Share of the water requirement that was met | 70% | 101% |
| Beneficial fraction | Share of water used by the plants, not lost from soil and leaves | 78% | 80% |
| Relative water deficit | Gap to the best-supplied fields | 23% | 24% |

- **Water was shared fairly, with room to improve.** A variation of 10 to 25% counts as "fair".
- **Paddy fields looked short of water.** Cotton met its requirement on average.
- **Most water went to crop growth.** About four fifths passed through the plants.

## Data

- **Paddy and cotton areas:** from [Crop Type Mapping](crop-type-mapping-india.md)
- **Water use:** 20 m maps from pyWaPOR, the open-source version of FAO's WaPOR model
- **Rainfall and reference evapotranspiration:** WaPOR v3
- **Crop coefficients:** FAO

## Method

1. **Separated** paddy (915 ha) from cotton (353 ha) with the crop map.
2. **Added up** the water used by each field over the season.
3. **Estimated** each crop's water requirement from reference evapotranspiration and crop coefficients.
4. **Calculated** the four indicators for both crops.

In a separate individual study, I ran the pyWaPOR model myself to map evapotranspiration, soil moisture and biomass
growth in Karnataka for October 2023.

## Limitations

- There were no field measurements, so water use is a model estimate.
- The same 199-day season was used for both crops, although paddy usually grows for about 150 days and cotton for 185.
  This probably makes the paddy shortage look larger than it was.
- Some cotton fields show more than 100% of their requirement, which points to waterlogging or errors in the estimates.
- Errors in the crop map carry through to these results.

## What Comes Next

[Water Productivity](irrigation-water-productivity-india.md) asks how much crop each field produced with the water it used.

## Tools

`Python` `pyWaPOR` `WaPOR v3` `QGIS`

## Credit

Carried out with three fellow students during my MSc at IHE Delft. The maps were redrawn from the project's results. Background on the canal scheme: Karimi and Pareeth (2020), *Remote Sensing Based Water Productivity Assessment, NLBC,
Karnataka, India*, IHE Delft.

[Previous: Crop Type Mapping](crop-type-mapping-india.md){ .md-button }
[Next: Water Productivity](irrigation-water-productivity-india.md){ .md-button }
[Back to Projects](index.md){ .md-button }
