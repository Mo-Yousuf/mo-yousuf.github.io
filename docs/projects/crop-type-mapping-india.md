---
hide:
  - navigation
---

# Crop Type Mapping in Karnataka, India

*Remote sensing project, 2025 · Narayanpur Left Bank Canal, Karnataka*

**Three linked projects:** **1. Crop Type Mapping** → [2. Irrigation Performance](irrigation-performance-india.md) → [3. Water Productivity](irrigation-water-productivity-india.md)

Which crops grow where? Radar and optical satellite images were used to map the crops of one monsoon season in 20 m detail, for a
1,500-hectare part of a large canal scheme.

![Map of crop types in the study area in seven classes, beside a bar chart of their areas: paddy rice 915 hectares, cotton 353, red gram 146, other crops 67, shrubland 15, built-up 11 and water under 1](../assets/images/karnataka-crop-types.png)

*Crop types in the 2019 kharif (monsoon) season.*

<div class="key-numbers" markdown>
<div markdown>**915 ha**
of paddy rice</div>
<div markdown>**353 ha**
of cotton</div>
<div markdown>**7**
land cover classes</div>
<div markdown>**85%**
agreement with IHE Delft's crop map</div>
</div>

## The Problem

Each crop needs a different amount of water, so managers cannot judge irrigation without knowing what is planted. Field surveys are
slow, and monsoon clouds hide the early season from optical satellites.

## Results

- **Paddy rice dominates.** It covered 61% of the area, mostly in large blocks in the north and west.
- **Cotton and red gram are mixed.** Cotton covered 23% and red gram (pigeon pea) 10%, in smaller fields in the centre and east.
- **The paddy map is the most consistent.** IHE Delft's own crop map gives the same class for 95% of my paddy area, but for only 40% of
  my red gram.

![Map showing where my crop map and IHE Delft's map give the same class, where they differ, and where cotton and red gram are mixed up](../assets/images/karnataka-crop-agreement.png)

*My map compared with IHE Delft's. The most common mix-up is between cotton and red gram.*

| My class | Area | Same class in IHE Delft's map |
|---|---|---|
| Paddy rice | 915 ha | 95% |
| Cotton | 353 ha | 83% |
| Red gram | 146 ha | 40% |
| Other crops | 67 ha | 77% |

## Data

- **Sentinel-1 radar:** monthly images, July to December 2019
- **Sentinel-2 optical:** cloud-free images, November and December 2019
- **Field points and classification script:** IHE Delft

## Method

1. **Prepared** monthly images in Google Earth Engine, with clouds removed from the optical data.
2. **Combined** the radar and optical bands. Radar sees through the monsoon clouds.
3. **Classified** seven classes with a Random Forest model, keeping 30% of the field points aside for testing.
4. **Smoothed** the map to remove single stray cells.
5. **Compared** the result with IHE Delft's own crop map.

## Limitations

- I do not have a saved accuracy figure for my map. Agreement with another map is not a measure of accuracy, because both can be wrong.
- For reference, IHE Delft's 2020 map of the whole scheme, made with a similar method, reached 86% accuracy (Karimi and Pareeth, 2020).
- Red gram is the least certain class.

## What Comes Next

The paddy and cotton areas from this map are the starting point for
[Irrigation Performance](irrigation-performance-india.md), which checks whether each crop got enough water.

## Tools

`Google Earth Engine` `Random Forest` `Sentinel-1` `Sentinel-2` `QGIS`

## Credit

I ran the classification during my MSc at IHE Delft, using field points and a script supplied by the institute. Background on the canal scheme: Karimi and Pareeth (2020), *Remote Sensing Based Water Productivity Assessment, NLBC,
Karnataka, India*, IHE Delft.

[Next: Irrigation Performance](irrigation-performance-india.md){ .md-button }
[Back to Projects](index.md){ .md-button }
