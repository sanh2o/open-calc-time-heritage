export function compute({ muE = 2.0, dwarfMass = 1.2 } = {}) {
  const mu = Math.max(1.0, Math.min(2.6, Number(muE) || 2.0));
  const m = Math.max(0.2, Math.min(6.0, Number(dwarfMass) || 1.2));
  // Chandrasekhar exact ideal limit = 5.76 / mu_e^2 => 1.44 Msun at mu_e = 2.0
  const mCh = 5.76 / (mu * mu);
  const ratio = m / mCh;
  const collapse = ratio >= 1 ? 1 : 0;
  return { mCh, marginSolar: Math.max(0, mCh - m), loadPct: ratio * 100, collapse };
}
