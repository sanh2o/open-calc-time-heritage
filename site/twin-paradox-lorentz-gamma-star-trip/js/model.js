export function gamma(beta) {
  const b = Math.max(0, Math.min(0.9999, beta));
  return 1 / Math.sqrt(1 - b * b);
}
export function tripAges(distLy, beta) {
  const b = Math.max(0.01, Math.min(0.9999, beta));
  const tEarth = distLy / b;
  const g = gamma(b);
  return { tEarth, tShip: tEarth / g, gamma: g, diff: tEarth - tEarth / g };
}
