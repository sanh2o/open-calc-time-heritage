export function stationRadiusM(rpm, gFrac = 1.0) {
  const w = (2 * Math.PI * Math.max(0.2, rpm)) / 60;
  return (gFrac * 9.80665) / (w * w);
}
export function rimSpeedMs(rpm, gFrac = 1.0) {
  const w = (2 * Math.PI * Math.max(0.2, rpm)) / 60;
  return w * stationRadiusM(rpm, gFrac);
}
export function headGradientPct(radiusM, heightM = 1.8) {
  return (heightM / Math.max(1.8, radiusM)) * 100;
}
