export const PRECESSION_YR = 25772;
export function ayanamsaDeg(year, zeroYear = 285) {
  return ((year - zeroYear) / PRECESSION_YR) * 360;
}
export function seasonalShiftDays(year, zeroYear = 285) {
  return ((year - zeroYear) / PRECESSION_YR) * 365.24219;
}
