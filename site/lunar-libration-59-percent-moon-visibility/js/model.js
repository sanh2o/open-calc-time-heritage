export function compute({ eccent, obliqDeg, diurnalDeg }) {
  const e = Math.max(0, Math.min(0.40, Number(eccent))); // orbital eccentricity
  const obliq = Math.max(0, Math.min(30, Number(obliqDeg))); // spin-orbit axial tilt deg
  const diurn = Math.max(0, Math.min(30, Number(diurnalDeg))); // diurnal parallax arcsin(R_host/a) deg
  // Kepler equation-of-center max longitudinal libration: (2e + 5/4 e^2) rad -> deg
  const lonKeplerDeg = (2 * e + 1.25 * e * e) * (180 / Math.PI);
  const lonTotalDeg = lonKeplerDeg + diurn;
  const latTotalDeg = obliq + diurn;
  // Cumulative visible fraction of sphere: 0.50 + lon/180 + lat/180 (clamped <= 1)
  const visibleFrac = Math.min(1.0, 0.50 + lonTotalDeg / 180 + latTotalDeg / 180);
  const extraPctPts = visibleFrac - 0.50;
  const hiddenFrac = 1 - visibleFrac;
  return { lonTotalDeg, latTotalDeg, visibleFrac, extraPctPts, hiddenFrac };
}
