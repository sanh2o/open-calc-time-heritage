export function compute({ latDeg, elevM }) {
  const a = 6378137.0; // WGS84 equatorial semi-major axis (m)
  const f = 1 / 298.257223563; // WGS84 flattening
  const b = a * (1 - f); // 6356752.314 m polar semi-minor axis
  const e2 = 2 * f - f * f;
  function rCenter(lat, h) {
    const phi = (Math.min(90, Math.max(-90, Number(lat))) * Math.PI) / 180;
    const s = Math.sin(phi), c = Math.cos(phi);
    const N = a / Math.sqrt(1 - e2 * s * s);
    const X = (N + h) * c;
    const Z = (N * (1 - e2) + h) * s;
    return Math.hypot(X, Z);
  }
  const h = Math.max(-500, Number(elevM));
  const rSeaM = rCenter(latDeg, 0);
  const rCenterM = rCenter(latDeg, h);
  const rEverestM = rCenter(27.988, 8849);
  const vsEverestM = rCenterM - rEverestM;
  const bulgeOverPoleM = rSeaM - b;
  return { rCenterKm: rCenterM / 1000, vsEverestM, bulgeOverPoleM, rSeaKm: rSeaM / 1000 };
}
