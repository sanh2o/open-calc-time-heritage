export function compute({ altDeg = 0, pressHpa = 1013, tempC = 10 } = {}) {
  const h = Math.max(0, Math.min(89, Number(altDeg) || 0));
  const P = Math.max(400, Number(pressHpa) || 1013);
  const T = Math.max(-40, Math.min(50, Number(tempC) || 10));
  // Exact Bennett (1982) formula (arcminutes) for apparent altitude h_a (degrees)
  const argDeg = h + 7.31 / (h + 4.4);
  const r0 = 1 / Math.tan(argDeg * Math.PI / 180);
  const ptScale = (P / 1010) * (283 / (273 + T));
  const refrArcmin = r0 * ptScale;
  const sunDiskRatio = refrArcmin / 32; // Sun angular diameter ≈ 32 arcmin
  const extraMinSet = refrArcmin / 15; // Earth rotates 15 arcmin/minute at equator
  return { refrArcmin, sunDiskRatio, extraMinSet, trueAltDeg: h - refrArcmin / 60 };
}
