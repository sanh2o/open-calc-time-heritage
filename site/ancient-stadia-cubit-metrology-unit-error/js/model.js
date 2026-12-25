export const TRUE_MERIDIAN_KM = 40007.86;
export function earthFromStadia(stadiaCount, metersPerStadium) {
  return (stadiaCount * metersPerStadium) / 1000;
}
export function errorPct(estKm) {
  return (estKm - TRUE_MERIDIAN_KM) / TRUE_MERIDIAN_KM;
}
export function earthFromAngle(distKm, angleDeg) {
  return distKm * (360 / Math.max(0.1, angleDeg));
}
