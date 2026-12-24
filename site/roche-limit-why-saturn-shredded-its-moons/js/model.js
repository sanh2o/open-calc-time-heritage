export function rocheFluidKm(rPlanetKm, rhoP, rhoM) {
  return 2.44 * rPlanetKm * Math.cbrt(Math.max(0.05, rhoP) / Math.max(0.05, rhoM));
}
export function rocheRigidKm(rPlanetKm, rhoP, rhoM) {
  return 1.26 * rPlanetKm * Math.cbrt(Math.max(0.05, rhoP) / Math.max(0.05, rhoM));
}
