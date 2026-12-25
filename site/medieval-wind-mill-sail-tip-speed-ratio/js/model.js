export function tipSpeedMs(tsr, windMs) {
  return tsr * windMs;
}
export function rpmFromTsr(tsr, windMs, radiusM) {
  const omega = tipSpeedMs(tsr, windMs) / Math.max(0.2, radiusM);
  return (omega * 60) / (2 * Math.PI);
}
export function powerKw(radiusM, windMs, cp, rho = 1.225) {
  const area = Math.PI * radiusM * radiusM;
  return (0.5 * rho * area * Math.pow(windMs, 3) * cp) / 1000;
}
