export function compute({ energyJ = 1200, boltKg = 0.40, effPct = 60 } = {}) {
  const E = Math.max(100, Number.isFinite(Number(energyJ)) ? Number(energyJ) : 1200);
  const m = Math.max(0.05, Number.isFinite(Number(boltKg)) ? Number(boltKg) : 0.40);
  const eta = Math.max(0.2, Math.min(0.85, (Number.isFinite(Number(effPct)) ? Number(effPct) : 60) / 100));
  const boltJ = E * eta;
  const vMs = Math.sqrt((2 * boltJ) / m);
  const g = 9.80665;
  const vacRangeM = (vMs * vMs) / g; // at 45 deg
  const dragEstM = vacRangeM * 0.78;
  return { vMs, boltJ, vacRangeM, dragEstM };
}
