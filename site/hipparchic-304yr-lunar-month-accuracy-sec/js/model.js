export function compute({ days = 111035, months = 3760 } = {}) {
  const D = Math.max(10, Number.isFinite(Number(days)) ? Number(days) : 111035);
  const M = Math.max(1, Number.isFinite(Number(months)) ? Number(months) : 3760);
  const exactMonth = 29.530588853; // J2000 synodic month (days)
  const estMonth = D / M;
  const errSec = (estMonth - exactMonth) * 86400;
  const absErrSec = Math.abs(errSec);
  const yrsFor1Day = Math.abs(estMonth - exactMonth) > 1e-12 ? (1 / Math.abs(estMonth - exactMonth)) / 12.368 : 999999;
  return { estMonth, errSec, absErrSec, yrsFor1Day };
}
