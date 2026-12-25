export function gravityAtLat(latDeg) {
  // WGS84 Somigliana normal gravity (m/s^2)
  const s = Math.sin((latDeg * Math.PI) / 180);
  const s2 = s * s;
  return 9.7803253359 * (1 + 0.00193185265241 * s2) / Math.sqrt(1 - 0.00669437999014 * s2);
}
export function clockDriftSecDay(refLatDeg, newLatDeg) {
  // Positive = gains time (runs fast); Negative = loses time (runs slow)
  const gRef = gravityAtLat(refLatDeg), gNew = gravityAtLat(newLatDeg);
  return 86400 * (Math.sqrt(gNew / gRef) - 1);
}
