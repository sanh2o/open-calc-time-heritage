export const G0 = 9.80665;
export function massRatio(dvMs, ispSec) {
  return Math.exp(Math.max(0, dvMs) / (Math.max(10, ispSec) * G0));
}
export function propFraction(dvMs, ispSec) { return 1 - 1 / massRatio(dvMs, ispSec); }
