export function lifetimeDays(altKm, hRef = 408, lRef = 450, H = 58) {
  return lRef * Math.exp((Math.max(150, altKm) - hRef) / H);
}
export function fmtLife(days) {
  if (days < 60) return `${days.toFixed(0)} d`;
  if (days < 730) return `${(days / 30.4).toFixed(0)} mo`;
  return `${(days / 365.25).toFixed(1)} yr`;
}
