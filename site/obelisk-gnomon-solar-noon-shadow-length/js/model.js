export function noonAltitudeDeg(latDeg, declDeg) {
  return Math.max(0.5, 90 - Math.abs(latDeg - declDeg));
}
export function shadowLengthM(heightM, latDeg, declDeg) {
  const z = Math.abs(latDeg - declDeg);
  return heightM * Math.tan((z * Math.PI) / 180);
}
export function latitudeFromShadow(heightM, shadowM, declDeg = 0) {
  return (Math.atan(shadowM / Math.max(1e-6, heightM)) * 180) / Math.PI + declDeg;
}
