export function driftKm(distKm, errDeg, { screenKm = 55 } = {}) {
  const crossKm = distKm * Math.sin((errDeg * Math.PI) / 180);
  const hitScreen = crossKm <= screenKm;
  return { distKm, errDeg, crossKm, hitScreen, missMarginKm: crossKm - screenKm };
}
