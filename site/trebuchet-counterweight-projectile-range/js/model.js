export function trebuchetRangeM(cwKg, projKg, dropM = 4, eff = 0.35) {
  return 2 * Math.max(0.05, eff) * (Math.max(1, cwKg) / Math.max(1, projKg)) * Math.max(0.5, dropM);
}
export function launchSpeedMs(cwKg, projKg, dropM = 4, eff = 0.35) {
  return Math.sqrt(trebuchetRangeM(cwKg, projKg, dropM, eff) * 9.80665);
}
