# Results — Geodetic vs. Geocentric Latitude: Why Plumb Lines Miss Earth's Exact Center by 21 km

Because Earth flattens at the poles (WGS84 f = 1/298.257, 21.4 km shorter polar radius!), at 45°N your plumb line misses Earth's center by 11.54 arcminutes (0.192°) — shifting surface north/south maps by 21.4 km!

- Study ID: Tier 3 #1578 (bessel-ellipsoid-geodetic-vs-geocentric-lat)
- Bundled hub: sanh2o/open-calc-time-heritage
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores tiny local gravitational deflection of the vertical (typically <10 arcsec, up to ~1′ in Himalayas).
- Evaluates sea-level reference ellipsoid height h = 0.
