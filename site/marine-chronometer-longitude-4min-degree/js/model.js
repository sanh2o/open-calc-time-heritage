export function longitudeErrorKm(driftSec, latDeg = 0) {
  const eqMetersPerSec = (40075017 / 86400);
  const cosLat = Math.cos((Math.min(89, Math.abs(latDeg)) * Math.PI) / 180);
  return (driftSec * eqMetersPerSec * cosLat) / 1000;
}
export function degreesFromSec(driftSec) {
  return driftSec / 240; // 4 min = 240 s per degree
}
