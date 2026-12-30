export function compute({ ecc = 0.206, meanDeg = 90 } = {}) {
  const e = Math.max(0, Math.min(0.9, Number.isFinite(Number(ecc)) ? Number(ecc) : 0.206));
  const Mdeg = Math.max(0, Math.min(180, Number.isFinite(Number(meanDeg)) ? Number(meanDeg) : 90));
  const M = Mdeg * Math.PI / 180;
  let E = M;
  for (let i = 0; i < 12; i++) {
    E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  }
  const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
  const eccDeg = E * 180 / Math.PI;
  const trueDeg = nu * 180 / Math.PI;
  const leadDeg = trueDeg - Mdeg;
  return { eccDeg, trueDeg, leadDeg, residDeg: Math.abs((E - e * Math.sin(E) - M) * 180 / Math.PI) };
}
