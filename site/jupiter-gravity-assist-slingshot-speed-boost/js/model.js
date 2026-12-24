export function maxSlingshotKms(uPlanet, turnDeg) {
  return 2 * Math.max(0, uPlanet) * Math.sin((Math.max(0, Math.min(180, turnDeg)) * Math.PI) / 360);
}
export function realAssistKms(vInf, turnDeg) {
  return 2 * Math.max(0, vInf) * Math.sin((Math.max(0, Math.min(180, turnDeg)) * Math.PI) / 360);
}
