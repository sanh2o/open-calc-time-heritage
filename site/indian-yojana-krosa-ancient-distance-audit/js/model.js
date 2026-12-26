export function toKm(count, unitKm) {
  return Math.max(0, count) * Math.max(0, unitKm);
}
export function walkHours(distanceKm, paceKmh = 4.5) {
  return Math.max(0, distanceKm) / Math.max(0.5, paceKmh);
}
export function ratioToRomanMile(unitKm) {
  return unitKm / 1.48;
}
