export function durabilityIdx(years, tauYr = 160) {
  return 100 * Math.exp(-Math.max(0, years) / Math.max(10, tauYr));
}
export function halfLifeYr(tauYr) { return tauYr * Math.LN2; }
