export function rocheRigidKm(rKm, rhoP, rhoM) {
  return 1.26 * rKm * Math.pow(Math.max(0.05, rhoP / Math.max(50, rhoM)), 1 / 3);
}
export function rocheFluidKm(rKm, rhoP, rhoM) {
  return 2.44 * rKm * Math.pow(Math.max(0.05, rhoP / Math.max(50, rhoM)), 1 / 3);
}
