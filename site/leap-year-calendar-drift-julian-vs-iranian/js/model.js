export const TROPICAL_YEAR = 365.24219;
export function avgYearLen(leapDays, cycleYrs) {
  return 365 + leapDays / Math.max(1, cycleYrs);
}
export function yearsPerDayDrift(leapDays, cycleYrs) {
  const err = Math.abs(avgYearLen(leapDays, cycleYrs) - TROPICAL_YEAR);
  return err > 0 ? 1 / err : Infinity;
}
