export function compute({ chandlerDays = 433, annualDays = 365.25 } = {}) {
  const tc = Math.max(250, Number.isFinite(Number(chandlerDays)) ? Number(chandlerDays) : 433);
  const ta = Math.max(250, Number.isFinite(Number(annualDays)) ? Number(annualDays) : 365.25);
  const df = Math.abs(1 / ta - 1 / tc);
  const beatDays = df > 1e-6 ? 1 / df : 99999;
  const beatYears = beatDays / 365.25;
  const elasticStretchPct = ((tc - 305) / 305) * 100;
  return { beatDays, beatYears, elasticStretchPct, freqGapDegDay: df * 360 };
}
