export const SOLAR_DAY_S = 86400;
export const TROPICAL_YEAR_DAYS = 365.24219;
export const SIDEREAL_DAY_S = SOLAR_DAY_S * (TROPICAL_YEAR_DAYS / (TROPICAL_YEAR_DAYS + 1));
export const DAILY_SHIFT_S = SOLAR_DAY_S - SIDEREAL_DAY_S;
export function starDriftDeg(solarDays) {
  return (solarDays / TROPICAL_YEAR_DAYS) * 360;
}
export function extraSiderealSpins(solarDays) {
  return solarDays / TROPICAL_YEAR_DAYS;
}
