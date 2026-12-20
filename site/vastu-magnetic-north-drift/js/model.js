// Pure ES module model for vastu-magnetic-north-drift.

export function wallOffsetCm(deg, plotMeters = 30) {
  return plotMeters * 100 * Math.tan((Math.abs(deg) * Math.PI) / 180);
}

export function interpolateDecl(site, year) {
  const s = site.series;
  if (year <= s[0].year) return { deg: s[0].deg, unc: s[0].unc };
  if (year >= s[s.length - 1].year) return { deg: s[s.length - 1].deg, unc: s[s.length - 1].unc };
  for (let i = 0; i < s.length - 1; i++) {
    if (year >= s[i].year && year <= s[i + 1].year) {
      const t = (year - s[i].year) / (s[i + 1].year - s[i].year);
      return {
        deg: s[i].deg + t * (s[i + 1].deg - s[i].deg),
        unc: s[i].unc + t * (s[i + 1].unc - s[i].unc),
      };
    }
  }
  return { deg: 0, unc: 0.5 };
}

export function totalAlignmentOffsetCm(declDeg, sensorErrDeg = 0, plotMeters = 30) {
  return wallOffsetCm(Math.abs(declDeg) + Math.abs(sensorErrDeg), plotMeters);
}

export function sortBySwing(sites) {
  return [...sites].sort((a, b) => b.swing_deg - a.swing_deg);
}
