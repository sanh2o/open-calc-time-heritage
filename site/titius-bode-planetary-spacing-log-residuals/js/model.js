export function compute({ indexN = 4, actualAu = 5.204 } = {}) {
  const n = Math.max(-1, Math.min(8, Math.round(Number(indexN) || 0)));
  const act = Math.max(0.2, Number(actualAu) || 1.0);
  const predAu = n < 0 ? 0.4 : 0.4 + 0.3 * Math.pow(2, n);
  const errAu = predAu - act;
  const errPct = (Math.abs(errAu) / act) * 100;
  return { predAu, errAu: errAu === 0 ? 0 : errAu, errPct, ratio: predAu / act };
}
