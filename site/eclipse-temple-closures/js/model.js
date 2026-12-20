export function closureStats(cities, { durationH = 3.0, includeLunar = true } = {}) {
  return cities.map((c) => {
    const solarHrs = c.solar_vis_dec * (c.sutak_solar_h + durationH);
    const lunarHrs = includeLunar ? c.lunar_vis_dec * (c.sutak_lunar_h + durationH) : 0;
    const totalHrsDec = solarHrs + lunarHrs;
    const closureDaysDec = totalHrsDec / 24;
    const eventCountDec = c.solar_vis_dec + (includeLunar ? c.lunar_vis_dec : 0);
    return { ...c, solarHrs, lunarHrs, totalHrsDec, closureDaysDec, eventCountDec };
  });
}
