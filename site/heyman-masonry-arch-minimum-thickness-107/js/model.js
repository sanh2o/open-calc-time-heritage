export function compute({ radiusM = 10, thickM = 2.0 } = {}) {
  const R = Math.max(1, Number(radiusM) || 10);
  const t = Math.max(0.1, Number(thickM) || 2.0);
  const trRatio = t / R;
  const minTR = 0.1075; // Heyman (1966) exact Couplet/Heyman semicircular arch minimum
  const minThickM = R * minTR;
  const geomFos = trRatio / minTR;
  const stable = geomFos >= 1 ? 1 : 0;
  return { trRatio, minThickM, geomFos, stable };
}
