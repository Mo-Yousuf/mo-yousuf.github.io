---
hide:
  - navigation
---

# Flood Watch on the Juba and Shabelle

*Personal project, Somalia, 2026*

How high are Somalia's two main rivers compared with a normal year? Daily water levels at five gauges, set against
the long-term record and the flood-risk levels.

<link rel="stylesheet" href="../../assets/leaflet/leaflet.css">
<div id="fw" data-base="../../assets/gauges/">Loading the gauge chart. If it does not appear, see the figures below.</div>
<script src="../../assets/leaflet/leaflet.js"></script>
<script src="../../assets/gauges/flood-watch.js"></script>

*Choose a gauge with the buttons or on the map, and move along the chart to read any day. Lines join gaps of up to a week. Data: SWALIM, to 3 – 4 December 2026.
This is an analysis of past data, not a live warning service. For current warnings, use the
[FAO SWALIM](https://www.faoswalim.org/) bulletins.*

## The Problem

The Juba and Shabelle supply water for farming in southern Somalia, and their floods displace people in towns such as
Belet Weyne. A single water level says little by itself: 4 m is ordinary in October and unusual in February. The aim was
to clean the gauge records and show each reading in context.

## Data

- **River gauges:** daily water levels, with discharge at three gauges, from FAO's Somalia Water and Land Information
  Management (SWALIM)
- **Juba:** Dollow (from 2015) and Luuq (from 1951, used here from 1963)
- **Shabelle:** Belet Weyne and Bulo Burti (from 1963) and Jowhar (from 1999)
- **Flood-risk levels:** SWALIM moderate, high and bank-full levels for each gauge

![Chart of data availability by gauge and year, with a gap at all gauges in the 1990s](../assets/images/juba-shabelle-data.png)

*Share of days with data in each year. Monitoring stopped during the 1990s. Data: FAO SWALIM.*

## Method

1. Combined the records for each gauge and gave every day a quality flag, such as good, recent, uncertain or capped at
   bank-full.
2. Left out the uncertain early years at Luuq (1951 – 1962) and one false zero reading.
3. Calculated the mean, the 10th to 90th percentile and the lowest and highest level for each calendar day, smoothed over
   15 days.
4. Compared 2025 and 2026 with that record and with the flood-risk levels.

## Results

- **All five gauges were below their flood-risk levels in early December 2026.** The Shabelle was 0.8 to 1.1 m lower than
  usual for the date, and the Juba 0.2 to 0.3 m lower.
- **In 2026, only the Shabelle passed a flood-risk level.** Belet Weyne spent 18 days at or above the moderate level, in
  May and October, and peaked at 7.10 m. Jowhar went above its high level for 3 days in October.
- **High water at Belet Weyne is more common in the recent record.** The river reached the 8.3 m bank-full level in one year
  between 1963 and 1990 (1981), and in ten years between 2005 and 2024.

| Gauge | River | Highest level in 2026 | Moderate / high / bank-full level | Days at or above moderate, 2026 |
|---|---|---|---|---|
| Dollow | Juba | 4.46 m (12 Oct) | 4.5 / 5.0 / 6.0 m | 0 |
| Luuq | Juba | 4.12 m (13 Oct) | 5.5 / 6.0 / 7.0 m | 0 |
| Belet Weyne | Shabelle | 7.10 m (12 May) | 6.5 / 7.3 / 8.3 m | 18 |
| Bulo Burti | Shabelle | 6.20 m (24 May) | 6.5 / 7.2 / 8.0 m | 0 |
| Jowhar | Shabelle | 5.38 m (14 Oct) | 5.0 / 5.25 / 5.5 m | 6 |

![Four charts of the Shabelle at Belet Weyne: monthly flow, flow duration, annual maximum flow and seasonal flow, for 1963 to 1990 and 2002 to 2026](../assets/images/shabelle-regime.png)

*The Shabelle at Belet Weyne before and after the gap in monitoring. Triangles mark years when the river reached the top
of the gauge, so the true peak was higher. Data: FAO SWALIM.*

## Limitations

- Recent flows are converted from water level using the 1963 – 1990 relationship. The river bed may have changed since then,
  so part of the difference between the two periods may not be real.
- The largest floods are cut off at the top of the gauge.
- Jowhar is downstream of irrigation barrages, so its levels reflect operation as well as rainfall.
- The lowest and highest lines are smoothed, so single extreme days can fall outside them.

## Data Credit

River level and discharge data, and the flood-risk levels, are from the
[Somalia Water and Land Information Management (SWALIM)](https://www.faoswalim.org/) project of the Food and Agriculture
Organization of the United Nations (FAO). The analysis and charts are my own and do not represent the views of FAO or SWALIM.

## Tools

`Python` `Pandas` `Matplotlib` `JavaScript` `Leaflet`

[Back to Projects](index.md){ .md-button }
