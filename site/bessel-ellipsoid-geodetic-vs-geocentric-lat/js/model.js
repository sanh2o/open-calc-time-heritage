export function compute({ latDeg = 45 } = {}) {
  const phiG = Math.max(0, Math.min(90, Number(latDeg) || 0));
  const f = 1 / 298.257223563; // WGS84 flattening
  const e2 = 2 * f - f * f;
  const rad = phiG * Math.PI / 180;
  const phiC = phiG === 90 ? 90 : Math.atan((1 - e2) * Math.tan(rad)) * 180 / Math.PI;
  const diffDeg = Math.max(0, phiG - phiC);
  const diffArcmin = diffDeg * 60;
  const groundOffsetKm = diffDeg * 111.195;
  return { phiC, diffDeg: diffDeg === 0 ? 0 : diffDeg, diffArcmin: diffArcmin === 0 ? 0 : diffArcmin, groundOffsetKm: groundOffsetKm === 0 ? 0 : groundOffsetKm };
}
