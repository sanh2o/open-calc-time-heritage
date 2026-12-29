export function compute({ radiusM, latDeg, gradMm }) {
  const R = Math.max(0.03, Number(radiusM)); // equatorial quadrant radius m
  const phi = (Math.max(5, Math.min(70, Number(latDeg))) * Math.PI) / 180;
  const gMm = Math.max(0.5, Number(gradMm)); // engraving spacing mm
  const omega = (2 * Math.PI) / 86400; // Earth rad/s
  const mmPerSec = omega * R * 1000;
  const mmPerMin = mmPerSec * 60;
  const secPerMark = gMm / mmPerSec;
  // Sun angular diameter 0.533 deg = 0.00930 rad -> penumbra width at distance R
  const penumbraMm = R * 1000 * 0.00930;
  // Minimum gnomon wall height above quadrant center ~ R * tan(phi) * 2
  const gnomonEdgeM = R / Math.cos(phi);
  return { mmPerSec, mmPerMin, secPerMark, penumbraMm, gnomonEdgeM };
}
