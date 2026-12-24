export function keplerAU(periodDays, mStarSolar = 1.0) {
  const py = Math.max(0.01, periodDays) / 365.256;
  return Math.cbrt(Math.max(0.05, mStarSolar) * py * py);
}
export function transitPpm(rEarth, rStarSolar = 1.0) {
  const ratio = (rEarth * 6371) / (Math.max(0.05, rStarSolar) * 696340);
  return ratio * ratio * 1e6;
}
