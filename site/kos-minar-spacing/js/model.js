export function kosStats(d) {
  const n = d.spacings_km.length;
  const meanKm = d.spacings_km.reduce((a, b) => a + b, 0) / n;
  const stdKm = Math.sqrt(d.spacings_km.reduce((a, b) => a + (b - meanKm) ** 2, 0) / n);
  const defs = d.definitions.map((x) => {
    const errPct = ((meanKm - x.km) / x.km) * 100;
    const maeKm = d.spacings_km.reduce((a, s) => a + Math.abs(s - x.km), 0) / n;
    return { ...x, errPct, absErrPct: Math.abs(errPct), maeKm };
  });
  return { n, meanKm, stdKm, cvPct: (stdKm / meanKm) * 100, defs };
}
