export function parentRemainingFrac(ageYr, halfLifeYr) {
  return Math.pow(0.5, ageYr / Math.max(1, halfLifeYr));
}
export function daughterToParentRatio(ageYr, halfLifeYr) {
  const f = parentRemainingFrac(ageYr, halfLifeYr);
  return (1 - f) / Math.max(1e-12, f);
}
export function ageFromRatio(dpRatio, halfLifeYr) {
  return (halfLifeYr / Math.LN2) * Math.log(1 + Math.max(0, dpRatio));
}
