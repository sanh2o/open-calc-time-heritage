export function synodicPeriod(siderealDays, yearDays) {
  return 1 / Math.max(1e-9, 1 / siderealDays - 1 / yearDays);
}
export function extraDays(siderealDays, yearDays) {
  return synodicPeriod(siderealDays, yearDays) - siderealDays;
}
export function extraAngleDeg(siderealDays, yearDays) {
  return (synodicPeriod(siderealDays, yearDays) / yearDays) * 360;
}
