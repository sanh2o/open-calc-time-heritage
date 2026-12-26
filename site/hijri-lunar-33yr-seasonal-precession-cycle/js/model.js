export const LUNAR_YR = 12 * 29.530589; // 354.367068 d
export const SOLAR_YR = 365.24219;
export function hijriToSolarYears(hYears) {
  return hYears * (LUNAR_YR / SOLAR_YR);
}
export function seasonalOffsetDays(hYears) {
  return hYears * (SOLAR_YR - LUNAR_YR);
}
export function fullLapHijriYears() {
  return SOLAR_YR / (SOLAR_YR - LUNAR_YR);
}
