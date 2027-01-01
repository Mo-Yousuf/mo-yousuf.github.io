---
hide:
  - navigation
---

# Water Productivity in Karnataka, India

*Remote sensing project, 2025 · Narayanpur Left Bank Canal, Karnataka*

**Three linked projects:** [1. Crop Type Mapping](crop-type-mapping-india.md) → [2. Irrigation Performance](irrigation-performance-india.md) → **3. Water Productivity**

How much crop does each cubic metre of water produce, and how much more could the fields yield?

![Maps of paddy and cotton produced per cubic metre of water, in five classes each](../assets/images/karnataka-water-productivity.png)

*Crop produced per cubic metre of water. The two maps use different scales.*

<div class="key-numbers" markdown>
<div markdown>**0.60 kg**
of paddy per cubic metre of water</div>
<div markdown>**0.30 kg**
of cotton per cubic metre of water</div>
<div markdown>**+1.1 t/ha**
possible paddy yield gain</div>
<div markdown>**+0.6 t/ha**
possible cotton yield gain</div>
</div>

## The Problem

Water is limited, so the aim is more crop from the same water. Comparing fields under the same crop shows where there is room
to improve, and where good practice already exists.

## Results

| Seasonal average | Paddy | Cotton |
|---|---|---|
| Water used (evapotranspiration) | 563 mm | 616 mm |
| Estimated yield | 3.4 t/ha | 1.9 t/ha |
| Crop per cubic metre of water | 0.60 kg | 0.30 kg |
| Possible yield gain | 1.1 t/ha | 0.6 t/ha |

- **Yields could rise.** The possible gain is the gap between the average field and the best 10% for the same crop.
- **High production and efficient water use rarely went together.** Only 2% of the paddy area and 0.4% of the cotton area met the
  targets for both.

![Maps of estimated yield for paddy and cotton in five classes each](../assets/images/karnataka-yield.png)

*Estimated yield for each crop. The two maps use different scales.*

## Data

- **Paddy and cotton areas:** from [Crop Type Mapping](crop-type-mapping-india.md)
- **Water used by each field:** the same seasonal maps as in [Irrigation Performance](irrigation-performance-india.md)
- **Biomass:** 20 m maps from pyWaPOR, the open-source version of FAO's WaPOR model

## Method

1. **Estimated** yield from seasonal biomass for each crop.
2. **Divided** yield by the water used, to get crop per cubic metre.
3. **Set targets** from the best 10% of fields under the same crop.
4. **Mapped** the gap between each field and the target.

## Limitations

- Yields are model estimates and were not checked against harvests.
- Kilograms of paddy and cotton are not equal in value, so the two crops should not be ranked by these numbers alone.
- Errors in the crop map and water use carry through to these results.

## Why It Matters for Somalia

The three steps need only satellite data and some field points to train the crop map, so they could be used to monitor irrigation along
the Juba and Shabelle, where field data are scarce.

## Tools

`Python` `pyWaPOR` `WaPOR v3` `QGIS`

## Credit

Carried out with three fellow students during my MSc at IHE Delft. The maps were redrawn from the project's results. Background on the canal scheme: Karimi and Pareeth (2020), *Remote Sensing Based Water Productivity Assessment, NLBC,
Karnataka, India*, IHE Delft.

[Previous: Irrigation Performance](irrigation-performance-india.md){ .md-button }
[Back to Projects](index.md){ .md-button }
