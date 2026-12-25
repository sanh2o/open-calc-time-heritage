export function dipArcmin(heightM) {
  return 1.76 * Math.sqrt(Math.max(0, heightM));
}
export function refractionArcmin(appAltDeg) {
  // Bennett's standard clear-sky refraction formula (arcminutes)
  const h = Math.max(2, Math.min(89.9, appAltDeg));
  return 1 / Math.tan(((h + 7.31 / (h + 4.4)) * Math.PI) / 180);
}
export function latFromNoonAlt(trueAltDeg, declDeg) {
  return (90 - trueAltDeg) + declDeg;
}
