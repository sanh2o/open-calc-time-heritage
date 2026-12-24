export function lagrangeDistKm(semiMajorKm, massRatio) {
  return semiMajorKm * Math.pow(Math.max(1e-12, massRatio) / 3, 1 / 3);
}
