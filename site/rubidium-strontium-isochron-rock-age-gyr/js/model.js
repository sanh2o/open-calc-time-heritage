export function compute({ slope = 0.066 } = {}) {
  const m = Math.max(0.0002, Math.min(0.25, Number.isFinite(Number(slope)) ? Number(slope) : 0.066));
  const lam = 1.42e-11; // 87Rb decay constant yr^-1 (t_1/2 = 48.8 Gyr)
  const ageYr = Math.log(1 + m) / lam;
  const ageGyr = ageYr / 1e9;
  const ageMyr = ageYr / 1e6;
  return { ageGyr, ageMyr, decayPct: (m / (1 + m)) * 100 };
}
