export const TROPICAL_YR = 365.24219;
export const SYNODIC_MO = 29.530589;
export function cycleErrorHours(years, months) {
  return (months * SYNODIC_MO - years * TROPICAL_YR) * 24;
}
export function driftDaysPerCentury(years, months) {
  return ((cycleErrorHours(years, months) / 24) / Math.max(1, years)) * 100;
}
export function leapMonthsInCycle(years, months) {
  return months - 12 * years;
}
