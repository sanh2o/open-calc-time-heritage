export function spotFluxWm2(nMirrors, rho = 0.55, sunWm2 = 700) {
  return Math.max(0, nMirrors) * Math.max(0.05, rho) * Math.max(100, sunWm2);
}
export function mirrorsNeeded(ignitionWm2 = 15000, rho = 0.55, sunWm2 = 700) {
  return Math.ceil(ignitionWm2 / (Math.max(0.05, rho) * Math.max(100, sunWm2)));
}
