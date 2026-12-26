export function clockErrorToLonDeg(errorSec) {
  return errorSec / 240; // 360 deg / 86400 s = 1/240 deg/s
}
export function clockErrorToKm(errorSec, latDeg = 0) {
  const nm = (errorSec / 4) * Math.cos((Math.min(89, Math.abs(latDeg)) * Math.PI) / 180);
  return nm * 1.852;
}
export function voyageDriftKm(secPerDay, days, latDeg = 30) {
  return clockErrorToKm(secPerDay * days, latDeg);
}
