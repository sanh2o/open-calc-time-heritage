export function compute({ wheelDiamM = 1.178, teeth = 400 } = {}) {
  const D = Math.max(0.4, Number.isFinite(Number(wheelDiamM)) ? Number(wheelDiamM) : 1.178);
  const N = Math.max(20, Math.round(Number.isFinite(Number(teeth)) ? Number(teeth) : 400));
  const circM = Math.PI * D;
  const distM = circM * N;
  const romanMileM = 1480;
  const errPct = ((distM - romanMileM) / romanMileM) * 100;
  return { circM, distM, distKm: distM / 1000, errPct };
}
