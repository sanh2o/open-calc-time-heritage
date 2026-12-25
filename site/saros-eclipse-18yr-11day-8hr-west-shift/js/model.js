export const SYNODIC_D = 29.530589;
export const DRACONIC_D = 27.212221;
export const ANOMALISTIC_D = 27.554550;
export function sarosDays(mult = 1) {
  return 223 * SYNODIC_D * mult;
}
export function draconicGapHours(mult = 1) {
  return (242 * DRACONIC_D - 223 * SYNODIC_D) * 24 * mult;
}
export function anomalisticGapHours(mult = 1) {
  return (239 * ANOMALISTIC_D - 223 * SYNODIC_D) * 24 * mult;
}
export function westShiftDeg(mult = 1) {
  const frac = (sarosDays(mult) % 1);
  return frac * 360;
}
