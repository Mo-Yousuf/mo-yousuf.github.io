---
hide:
  - navigation
---

# Temperature in Somaliland

*Personal project*

How temperature varies across Somaliland and through the year, and how it has changed in Hargeisa since 2000.

![District map of air temperature on 5 January 2024, warmest along the coast and coolest in the highlands](../assets/images/somaliland-temperature-districts.png)

*Air temperature at 2 m by district for one hour, 5 January 2024 at 04:00 UTC (7 am local time), from ERA5-Land.*

## Data

- **ERA5-Land hourly** air temperature for 2024, for the national maps
- **ERA5-Land monthly** air temperature for 2000 – 2025, for the Hargeisa trend

## Method

1. Extracted ERA5-Land from Google Earth Engine into Xarray, and clipped it to Somaliland.
2. Averaged hourly values into monthly, seasonal and annual maps.
3. Separated the Hargeisa series into seasonal cycle and long-term trend (STL decomposition).
4. Tested the trend with the Mann-Kendall test and looked for a change point with the Pettitt test.

## Results

**The coast and the highlands differ sharply.** In 2024 the northern coast averaged close to 30 °C, while the
highlands near Hargeisa and Erigavo averaged about 21 – 23 °C.

![Twelve monthly temperature maps for 2024](../assets/images/somaliland-temperature-monthly-2024.png)

*Monthly mean temperature in 2024. The coast is hottest from June to September.*

**Hargeisa has warmed.** The trend is about **0.25 °C per decade** since 2000. The change-point test places a shift
around April 2015, with the later period about 0.4 °C warmer on average.

![Monthly temperature in Hargeisa from 2000 to 2025 with the long-term trend and a change point in April 2015](../assets/images/hargeisa-temperature-trend.png)

*Monthly temperature (blue), long-term trend (red) and detected change point (dashed line).*

## Limitations

- ERA5-Land is a model-based dataset with cells of about 10 km. It has not been checked against weather stations here.
- The tests were run on the smoothed trend, which makes changes look more certain than they are. The change point is
  best read as approximate.
- The national maps cover one year, so they show a pattern and not a long-term average.

## Tools

`ERA5-Land` `Google Earth Engine` `Python` `Xarray` `STL` `Mann-Kendall`

*Method developed from training in climate analysis with Earth Engine and Python.*

[Back to Projects](index.md){ .md-button }
