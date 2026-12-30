export function compute({ ecc = 0.0167 } = {}) {
  const e = Math.max(0, Math.min(0.6, Number.isFinite(Number(ecc)) ? Number(ecc) : 0.0167));
  const ratio = Math.pow((1 + e) / (1 - e), 2);
  const swingPct = (ratio - 1) * 100;
  const meanBoostPct = (1 / Math.sqrt(1 - e * e) - 1) * 100;
  return { ratio, swingPct, meanBoostPct, distRatio: (1 + e) / (1 - e) };
}
