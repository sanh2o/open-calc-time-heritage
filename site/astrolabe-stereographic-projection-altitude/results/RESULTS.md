# Results — Planispheric Astrolabe Geometry: Why Stereographic Projection Keeps Circles Round

Projecting from the South Celestial Pole onto the Equatorial plane maps every star at declination δ to radius r = R_eq · tan((90° − δ)/2)! The Celestial Equator sits at 1.00·R, Tropic of Cancer (+23.4°) shrinks to 0.656·R, and Tropic of Capricorn (−23.4°) expands to 1.524·R (the brass rim)!

- Study ID: Tier 3 #1160 (astrolabe-stereographic-projection-altitude)
- Bundled hub: sanh2o/open-calc-time-heritage
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Covers declination circles; horizon and altitude almucantar circles depend additionally on observer latitude.
- Outer rim truncates near −23.4° because southern declinations blow up toward infinity at −90°.
