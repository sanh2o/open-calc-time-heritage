export function twinSpots(angleDeg, dop = 0.6) {
  const rad = (angleDeg * Math.PI) / 180;
  const p = Math.max(0, Math.min(1, dop));
  const i1 = 0.5 * (1 + p * Math.cos(2 * rad));
  const i2 = 0.5 * (1 - p * Math.cos(2 * rad));
  return { i1, i2, diff: Math.abs(i1 - i2) };
}
