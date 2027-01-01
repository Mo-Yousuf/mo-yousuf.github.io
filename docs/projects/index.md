---
hide:
  - toc
  - navigation
---
<!-- To add a project: copy one project-card block into the right group below. -->

# Projects

Selected work in climate forecasting, hydrology, remote sensing and water infrastructure. More write-ups are in preparation.

<div class="project-topics" markdown>
[:material-weather-pouring: Climate & Forecasting](#climate)
[:material-waves: Hydrology & Groundwater](#hydrology)
[:material-satellite-variant: Remote Sensing](#remote-sensing)
[:material-pipe-valve: Water Infrastructure](#infrastructure)
</div>

## :material-weather-pouring:{ .topic-icon } Climate & Forecasting { #climate }

<div class="grid project-grid" markdown>

<div class="project-card" markdown>
![District map of air temperature in Somaliland](../assets/images/somaliland-temperature-districts-cover.png)

### [Temperature in Somaliland](somaliland-temperature.md)

*Personal project*

National temperature maps for 2024, and a warming trend of about 0.25 °C per decade in Hargeisa since 2000.

`ERA5-Land` `Xarray` `Trend analysis`

[View Project](somaliland-temperature.md){ .md-button }
</div>

<div class="project-card" markdown>
### Sub-seasonal Water Forecasts for East Africa

*International Water Management Institute (IWMI), 2026*

Helped calibrate ECMWF extended-range forecasts against the ICPAC rainfall archive and produce water forecast products for the East Africa Hazards Watch platform.

`Quantile mapping` `CNN` `ECMWF` `ICPAC`
</div>

</div>

## :material-waves:{ .topic-icon } Hydrology & Groundwater { #hydrology }

<div class="grid project-grid" markdown>

<div class="project-card" markdown>
![Map of usable groundwater potential in Somaliland](../assets/images/groundwater-cover.png)

### [Usable Groundwater Potential of Somaliland](groundwater-potential-somaliland.md)

*RUM Consulting Engineers, 2026*

A national 30 m map of where boreholes are likely to give enough water of acceptable quality, built from
719 boreholes and eleven satellite and hydrogeological layers.

`Python` `Earth Engine` `AHP` `Kriging`

[View Project](groundwater-potential-somaliland.md){ .md-button }
</div>

<div class="project-card" markdown>
![Water level of the Shabelle at Belet Weyne in 2025 and 2026 against the long-term record](../assets/images/juba-shabelle-cover.png)

### [Flood Watch on the Juba and Shabelle](juba-shabelle-flood-watch.md)

*Personal project, Somalia, 2026*

Daily water levels at five river gauges, compared with the long-term record and flood-risk levels in an interactive chart.

`Python` `Pandas` `JavaScript` `SWALIM`

[View Project](juba-shabelle-flood-watch.md){ .md-button }
</div>

<div class="project-card" markdown>
![Land flooded around Beledweyne in November 2023](../assets/images/beledweyne-cover.png)

### [Can Free Data Show Where Beledweyne Will Flood?](beledweyne-flood-hazard.md)

*Personal project, Somalia, 2026*

A flood hazard map built from free global data, and tested against five real floods seen by satellite.

`Sentinel-1` `Sentinel-2` `Earth Engine` `AHP`

[View Project](beledweyne-flood-hazard.md){ .md-button }
</div>

<div class="project-card" markdown>
![Suitability map for a new haffir around Qoolbulale](../assets/images/qoolbulale-cover.png)

### [Where Should Qoolbulale's Next Haffir Go?](qoolbulale-haffir-siting.md)

*Personal project, Maroodi Jeeh, 2026*

Scored 900 km² to site a second village haffir, then simulated 45 years of daily water storage to size it.

`AHP` `HEC-HMS` `Water balance`

[View Project](qoolbulale-haffir-siting.md){ .md-button }
</div>

<div class="project-card" markdown>
![Watershed of the Darar Weyne sand dam site](../assets/images/darar-weyne-cover.png)

### [Darar Weyne Sand Dam: Flood Check](darar-weyne-sand-dam.md)

*RUM Consulting Engineers, 2026*

Design floods for a proposed sand dam on a river with no flow measurements, and how uncertain they are.

`HEC-HMS` `Flood frequency` `Uncertainty`

[View Project](darar-weyne-sand-dam.md){ .md-button }
</div>

<div class="project-card" markdown>
### Rainwater Harvesting Model

*MSc research, Universiti Putra Malaysia*

A daily water balance model that evaluates how rainwater harvesting systems perform under different rainfall and design parameters, with sensitivity analysis. Manuscript under review.

`Water balance` `Sensitivity analysis`
</div>

<div class="project-card" markdown>
### Groundwater Mapping for Climate Resilience

*Horn-Aquatech, Somaliland*

Borehole inventory, water quality and isotope sampling, and hydrogeological and geophysical surveys, supported by GIS and remote sensing analysis.

`Hydrogeology` `GIS` `Isotope sampling`
</div>

<div class="project-card" markdown>
### Water Resources Assessment in 39 Communities

*Horn-Aquatech, KfW-funded*

Feasibility studies and a baseline water resources assessment across three river sub-catchments in the Burco, Oodweyne and Sheikh districts.

`KoboToolbox` `QField` `Feasibility`
</div>

</div>

## :material-satellite-variant:{ .topic-icon } Remote Sensing { #remote-sensing }

<div class="grid project-grid" markdown>

<div class="project-card" markdown>
![Map of paddy rice and cotton fields in the study area](../assets/images/karnataka-cover.png)

### [1. Crop Type Mapping in Karnataka, India](crop-type-mapping-india.md)

*Remote sensing project, Karnataka, 2025*

Seven classes mapped from Sentinel-1 radar and Sentinel-2 images, and compared with IHE Delft's own crop map. First of three linked projects.

`Random Forest` `Earth Engine` `Sentinel-1/2`

[View Project](crop-type-mapping-india.md){ .md-button }
</div>

<div class="project-card" markdown>
![Map of paddy fields by share of water requirement met](../assets/images/karnataka-performance-cover.png)

### [2. Irrigation Performance in Karnataka, India](irrigation-performance-india.md)

*Remote sensing project, Karnataka, 2025*

Uses the crop map to check whether paddy and cotton got enough water, and whether it was shared fairly.

`pyWaPOR` `WaPOR v3` `Python`

[View Project](irrigation-performance-india.md){ .md-button }
</div>

<div class="project-card" markdown>
![Map of estimated paddy yield](../assets/images/karnataka-productivity-cover.png)

### [3. Water Productivity in Karnataka, India](irrigation-water-productivity-india.md)

*Remote sensing project, Karnataka, 2025*

Compares crop yield with the water used, and estimates how much more each field could produce.

`pyWaPOR` `WaPOR v3` `Python`

[View Project](irrigation-water-productivity-india.md){ .md-button }
</div>

<div class="project-card" markdown>
![Burn severity map of the Daalo forest](../assets/images/daalo-cover.png)

### [Daalo Forest Wildfire, 2025](daalo-wildfire-2025.md)

*Personal project, Sanaag*

Mapped burned area and severity with Sentinel-2, and compared the result with other satellite products and a field report.

`Sentinel-2` `Earth Engine` `Burn severity`

[View Project](daalo-wildfire-2025.md){ .md-button }
</div>

</div>

## :material-pipe-valve:{ .topic-icon } Water Infrastructure { #infrastructure }

<div class="grid project-grid" markdown>

<div class="project-card" markdown>
### Water for Rural Resilience

*Ministry of Water Resources Development, World Bank-funded, 2022 – 2024*

Coordinated a multi-ministry project that shortlisted 50 priority villages, rehabilitated five water harvesting dams and completed detailed designs for 14 more.

`Water harvesting` `Coordination` `Safeguards`
</div>

<div class="project-card" markdown>
### Dams and Rural Water Supply

*Ministry of Water Resources Development, AfDB-funded, 2020 – 2021*

Supervised construction of the 83,000 m³ Faraweyne haffir dam, and led construction and rehabilitation of 23 mini water supply systems.

`Dam construction` `Hydraulics` `QA/QC`
</div>

</div>
