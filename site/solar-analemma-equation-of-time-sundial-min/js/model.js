export function compute({ dayOfYr = 307 } = {}) {
  const N = Math.max(1, Math.min(365, Math.round(Number.isFinite(Number(dayOfYr)) ? Number(dayOfYr) : 307)));
  const B = ((360 / 365) * (N - 81)) * Math.PI / 180;
  const obliqMin = 9.87 * Math.sin(2 * B);
  const eccMin = -7.53 * Math.cos(B) - 1.5 * Math.sin(B);
  const eotMin = obliqMin + eccMin;
  return { eotMin, obliqMin, eccMin, absMin: Math.abs(eotMin) };
}
