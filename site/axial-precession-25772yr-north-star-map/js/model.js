export const PRECESSION_YR = 25772;
export const OBLIQUITY_DEG = 23.44;
export function phaseAngleDeg(year, refYear = 2026) {
  return (((year - refYear) / PRECESSION_YR) * 360) % 360;
}
export function poleSeparationDeg(year, refYear = 2026) {
  const th = ((year - refYear) / PRECESSION_YR) * 2 * Math.PI;
  const eps = (OBLIQUITY_DEG * Math.PI) / 180;
  // Great-circle angular separation between two points on cone of half-angle eps
  const cosD = Math.sin(eps) * Math.sin(eps) * Math.cos(th) + Math.cos(eps) * Math.cos(eps);
  return (Math.acos(Math.min(1, Math.max(-1, cosD))) * 180) / Math.PI;
}
export function equinoxDriftDeg(years) {
  return (years / PRECESSION_YR) * 360;
}
