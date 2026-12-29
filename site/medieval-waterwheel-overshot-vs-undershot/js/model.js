export function compute({ flowM3s, headM, effPct }) {
  const Q = Math.max(0.02, Number(flowM3s));
  const H = Math.max(0.5, Number(headM));
  const eta = Math.max(0.1, Math.min(0.9, Number(effPct) / 100));
  const grossKw = (1000 * 9.81 * Q * H) / 1000;
  const shaftKw = grossKw * eta;
  const horsepower = shaftKw / 0.7457;
  const humanEquiv = shaftKw / 0.10; // ~100W sustained human labor
  return { grossKw, shaftKw, horsepower, humanEquiv };
}
