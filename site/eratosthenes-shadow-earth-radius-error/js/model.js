export function circumferenceKm(distKm, angleDeg) {
  return distKm * (360 / Math.max(0.5, angleDeg));
}
export function errorPct(estKm, trueKm = 40008) {
  return ((estKm - trueKm) / trueKm) * 100;
}
