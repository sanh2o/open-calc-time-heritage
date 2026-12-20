# Results — Is Your Rahu Kaal Off Because the App Uses Clock Time?

Exact 2026 NOAA/Meeus sunrise & sunset (all 365 days) across **25 Indian cities** spanning `68.97°E` (Dwarka) to `96.16°E` (Tezu).

| City | State | Lon (°E) | IST Offset | Avg Start Error | Max Error | Overlap % | Day Length Range |
|---|---|---:|---:|---:|---:|---:|---:|
| Dwarka | GJ | 68.97 | +54.1 min | -54.1 min | 91.1 min | 39.8% | 10.8–13.5 h |
| Bhuj | GJ | 69.67 | +51.3 min | -51.3 min | 89.9 min | 42.9% | 10.7–13.6 h |
| Ahmedabad | GJ | 72.57 | +39.7 min | -39.7 min | 77.9 min | 55.6% | 10.7–13.6 h |
| Mumbai | MH | 72.88 | +38.5 min | -38.4 min | 71.0 min | 56.9% | 11.0–13.3 h |
| Panaji | GA | 73.83 | +34.7 min | -34.6 min | 62.3 min | 61.1% | 11.2–13.1 h |
| Pune | MH | 73.86 | +34.6 min | -34.5 min | 66.3 min | 61.2% | 11.0–13.2 h |
| Srinagar | JK | 74.80 | +30.8 min | -30.7 min | 88.2 min | 62.2% | 9.9–14.4 h |
| Ujjain | MP | 75.78 | +26.9 min | -26.8 min | 65.3 min | 68.7% | 10.7–13.6 h |
| Jaipur | RJ | 75.79 | +26.8 min | -26.8 min | 71.3 min | 67.9% | 10.4–13.8 h |
| Kochi | KL | 76.27 | +24.9 min | -24.9 min | 45.4 min | 71.7% | 11.5–12.7 h |
| Thiruvananthapuram | KL | 76.94 | +22.2 min | -22.2 min | 41.0 min | 74.6% | 11.6–12.6 h |
| Delhi | DL | 77.21 | +21.2 min | -21.1 min | 68.5 min | 71.9% | 10.3–14.0 h |
| Leh | LA | 77.58 | +19.7 min | -19.6 min | 77.2 min | 70.3% | 9.9–14.4 h |
| Bengaluru | KA | 77.59 | +19.6 min | -19.6 min | 43.9 min | 77.1% | 11.4–12.9 h |
| Hyderabad | TS | 78.49 | +16.0 min | -16.0 min | 46.2 min | 79.5% | 11.1–13.2 h |
| Nagpur | MH | 79.09 | +13.6 min | -13.6 min | 49.1 min | 80.0% | 10.8–13.4 h |
| Chennai | TN | 80.27 | +8.9 min | -8.9 min | 33.3 min | 85.4% | 11.3–12.9 h |
| Lucknow | UP | 80.95 | +6.2 min | -6.2 min | 50.6 min | 80.5% | 10.4–13.8 h |
| Varanasi | UP | 82.97 | -1.9 min | +1.9 min | 42.3 min | 82.0% | 10.6–13.7 h |
| Patna | BR | 85.14 | -10.6 min | +10.6 min | 51.3 min | 79.8% | 10.5–13.7 h |
| Kolkata | WB | 88.36 | -23.4 min | +23.5 min | 60.2 min | 72.2% | 10.8–13.5 h |
| Gangtok | SK | 88.61 | -24.4 min | +24.5 min | 67.8 min | 69.7% | 10.4–13.9 h |
| Guwahati | AS | 91.74 | -37.0 min | +37.0 min | 78.5 min | 58.3% | 10.5–13.8 h |
| Itanagar | AR | 93.61 | -44.4 min | +44.5 min | 87.4 min | 50.5% | 10.4–13.8 h |
| Tezu | AR | 96.16 | -54.6 min | +54.7 min | 98.8 min | 39.9% | 10.4–13.9 h |

## Key Reveal

- **Dwarka (west)** and **Tezu (east)** sit nearly **109 minutes** apart in sunrise — each misses the fixed 06:00–18:00 clock table by **~54 min** and agrees only **~40%** of the time.
- **Mumbai** misses by **−38.4 min** (only **56.9%** overlap). Even **Varanasi** (0.47° from IST 82.5°E) drifts **15.4 min** on average due to seasonal day-length swing.
