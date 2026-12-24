export function manningFlowM3s(slope, widthM = 1.2, depthM = 1.0, n = 0.014) {
  const A = widthM * depthM;
  const P = widthM + 2 * depthM;
  const R = A / P;
  return (A / Math.max(0.005, n)) * Math.pow(R, 2 / 3) * Math.sqrt(Math.max(0.00001, slope));
}
export function mld(slope, widthM = 1.2, depthM = 1.0, n = 0.014) {
  return manningFlowM3s(slope, widthM, depthM, n) * 86.4;
}
