export function compute({ sheaves, sheaveEffPct, loadKg }) {
  const N = Math.max(1, Math.round(Number(sheaves)));
  const eta = Math.max(0.50, Math.min(0.995, Number(sheaveEffPct) / 100));
  const W = Math.max(10, Number(loadKg));
  // Compound block-and-tackle actual mechanical advantage: sum_{k=1..N} eta^k
  const ama = (eta * (1 - Math.pow(eta, N))) / (1 - eta);
  const ceilingAma = eta / (1 - eta);
  const sysEff = ama / N;
  const pullKgf = W / ama;
  const frictionLostFrac = 1 - sysEff;
  return { ama, ceilingAma, sysEff, pullKgf, frictionLostFrac };
}
