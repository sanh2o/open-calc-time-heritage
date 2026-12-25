export const SYNODIC_MONTH_D = 29.530589;
export const TROPICAL_YR_D = 365.24219;
export function cycleDriftHours(years, leapMonths) {
  const totalMo = years * 12 + leapMonths;
  const lunarDays = totalMo * SYNODIC_MONTH_D;
  const solarDays = years * TROPICAL_YR_D;
  return (lunarDays - solarDays) * 24;
}
export function driftMinPerYear(years, leapMonths) {
  return (cycleDriftHours(years, leapMonths) * 60) / Math.max(1, years);
}
