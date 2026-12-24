export function jumpHeightM(v0Ms, gMs2) {
  return (v0Ms * v0Ms) / (2 * Math.max(0.0005, gMs2));
}
export function pctOfEscape(v0Ms, vEscMs) { return (v0Ms / Math.max(0.1, vEscMs)) * 100; }
