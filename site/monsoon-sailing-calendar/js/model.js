export function voyageDays(distNm, windKt, dirScore, { hullCapKt = 6.5 } = {}) {
  // Positive dirScore = favorable westbound (Mumbai -> Aden)
  const rawKt = windKt * (0.28 + 0.20 * dirScore);
  const vmgKt = dirScore >= 0 ? Math.min(hullCapKt, Math.max(1.8, rawKt)) : Math.max(0.8, 1.4 - 0.8 * Math.abs(dirScore));
  return distNm / (vmgKt * 24);
}
export function sailingCalendar(d, opts = {}) {
  return d.months.map((x) => {
    const daysWest = voyageDays(d.distance_nm, x.wind_kt, x.dir_to_aden, opts);
    const daysEast = voyageDays(d.distance_nm, x.wind_kt, -x.dir_to_aden, opts);
    const westOpen = x.dir_to_aden >= 0.5 && x.storm_risk < 0.3;
    const eastOpen = -x.dir_to_aden >= 0.5 && x.storm_risk < 0.4;
    return { ...x, daysWest, daysEast, westOpen, eastOpen };
  });
}
