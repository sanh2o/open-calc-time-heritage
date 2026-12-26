export function launchSpeedMs(energyJ, massKg, eff = 0.60) {
  return Math.sqrt((2 * Math.max(0, energyJ) * eff) / Math.max(0.05, massKg));
}
export function ballisticRangeM(v0Ms, angleDeg = 45, dragKeep = 0.80) {
  const rad = (angleDeg * Math.PI) / 180;
  return ((v0Ms * v0Ms * Math.sin(2 * rad)) / 9.80665) * dragKeep;
}
