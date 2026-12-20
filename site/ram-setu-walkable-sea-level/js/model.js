export function seaLevelAt(points, kaBp) {
  const sorted = [...points].sort((a, b) => b.ka_bp - a.ka_bp);
  if (kaBp >= sorted[0].ka_bp) return sorted[0].sl_m;
  if (kaBp <= sorted[sorted.length - 1].ka_bp) return sorted[sorted.length - 1].sl_m;
  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i], b = sorted[i + 1];
    if (kaBp <= a.ka_bp && kaBp >= b.ka_bp) {
      const f = (a.ka_bp - kaBp) / (a.ka_bp - b.ka_bp);
      return a.sl_m + f * (b.sl_m - a.sl_m);
    }
  }
  return 0;
}
export function crossingWindow(points, crestDepthM = -2.5) {
  // Find latest ka BP where sea level <= crestDepthM (exposed land bridge)
  for (let ka = 0; ka <= 12.0; ka += 0.05) {
    if (seaLevelAt(points, ka) <= crestDepthM) {
      const approxYearBce = Math.round(ka * 1000 - 1950);
      return { lastExposedKa: ka, approxYearBce, depthTodayM: Math.abs(crestDepthM) };
    }
  }
  return { lastExposedKa: 12.0, approxYearBce: 10050, depthTodayM: Math.abs(crestDepthM) };
}
