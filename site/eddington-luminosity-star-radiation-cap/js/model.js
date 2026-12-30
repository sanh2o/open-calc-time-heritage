export function compute({ massSolar = 20, starLumSolar = 100000 } = {}) {
  const m = Math.max(0.1, Number(massSolar) || 20);
  const l = Math.max(0.01, Number(starLumSolar) || 100000);
  const lEddSolar = 32000 * m; // ionized H approximation (3.2e4 L_sun / M_sun)
  const eddRatio = l / lEddSolar;
  const superEdd = eddRatio >= 1 ? 1 : 0;
  return { lEddSolar, eddRatio, eddPct: eddRatio * 100, superEdd };
}
