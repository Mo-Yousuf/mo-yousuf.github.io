---
hide:
  - navigation
---

# Drought Forecasting with Deep Learning

*MSc thesis, IHE Delft, 2025 · Douro River Basin, Spain*

Can a neural network make four-week rainfall forecasts more useful for managing drought, and does it do better than a
simple statistical correction?

![Mean forecast error by year from 2000 to 2016 for the raw forecast, the neural network and quantile mapping. Both corrections are lower than the raw forecast in every year.](../assets/images/thesis-crps.png)

*Forecast error (CRPS, lower is better) in each left-out year of the cross-validation. Both corrections beat the raw
forecast every year, and quantile mapping has the lowest average.*

## The Problem

Agriculture uses about 90% of the water in the Douro basin, so reservoir managers need early signs of a dry month.
Forecasts several weeks ahead exist, but they are coarse, biased and too confident: the forecast members look alike and
often miss what happens. Post-processing corrects those errors using past forecasts and observations.

## Data

- **Forecasts:** ECMWF extended-range reforecasts with 11 members, on a 1.5° grid
- **Predictors:** rainfall, 2 m temperature and 500 hPa geopotential height, plus the North Atlantic Oscillation and sea
  surface temperature
- **Observations:** catchment rainfall from the Douro River Basin Authority
- **Target:** total rainfall over 28 days in the Órbigo sub-basin

![Map of the Órbigo system and its study sub-catchment within the Douro basin in Spain](../assets/images/thesis-study-area.png)

*The study area within the Douro basin.*

## Method

1. Trained a convolutional neural network (CNN) to turn the forecast maps into a full rainfall probability distribution.
2. Built a simpler correction, quantile mapping, as a benchmark.
3. Tested both by leaving out one year at a time from 2000 to 2016.
4. Tested them again on 2017 – 2018, which neither had seen.

??? note "Workflow diagram"
    ![Workflow from data preparation and pre-processing to the neural network and evaluation](../assets/images/thesis-method.png)

## Results

- **Both methods improved on the raw forecast.** On the unseen years, the network cut the average error from 44.2 mm to
  38.3 mm.
- **The simpler method did better.** Quantile mapping beat the network in cross-validation, on the unseen years and in
  every season tested.
- **The network made the forecasts less overconfident.** Observed rainfall fell at or beyond the edge of the forecast range less often than
  with the raw forecast, although some of that error remained.

| Improvement over the raw forecast (CRPSS) | Neural network | Quantile mapping |
|---|---|---|
| Cross-validation, 2000 – 2016 | 21.1% | 29.6% |
| **Unseen years, 2017 – 2018** | **13.2%** | **28.2%** |

![Two histograms for 2017 to 2018. The raw forecast has tall bars at both ends, and the neural network's bars are flatter.](../assets/images/thesis-pit.png)

*Where the observed rainfall fell within the forecast range, 2017 – 2018. A reliable forecast gives bars level with the
dashed line. The raw forecast (left) piles up at both ends, and the network (right) is flatter but not level.*

## What I Learned

A deep learning model needs a strong, simple benchmark. With a small sample, a method with few parameters was hard to beat.
The next step I would test is a hybrid that uses both.

## Limitations

- The training sample is small, with few very wet periods, so heavy rainfall is forecast poorly.
- Neither method added much skill in winter (under 7%).
- The test covers one sub-basin and two years, so the results may not carry over to other places.

## Tools

`Python` `Xarray` `TensorFlow` `ECMWF`

[Back to Projects](index.md){ .md-button }
