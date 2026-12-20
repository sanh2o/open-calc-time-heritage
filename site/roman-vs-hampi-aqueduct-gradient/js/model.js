export function manningFlow(c, { n = 0.018, slopeOverride = null } = {}) {
  const sKm = slopeOverride !== null ? slopeOverride : c.slope_m_km;
  const s = sKm / 1000;
  const A = c.w * c.d;
  const P = c.w + 2 * c.d;
  const R = A / P;
  const velMs = (1 / n) * Math.pow(R, 2 / 3) * Math.sqrt(s);
  const mld = A * velMs * 86.4;
  return { ...c, sKm, A, R, velMs, mld, selfClean: velMs >= 0.6 };
}
