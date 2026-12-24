export function starLum(mSolar) {
  return Math.pow(Math.max(0.08, mSolar), 3.5);
}
export function hzInnerAU(lumSolar) {
  return Math.sqrt(Math.max(1e-6, lumSolar) / 1.10);
}
export function hzOuterAU(lumSolar) {
  return Math.sqrt(Math.max(1e-6, lumSolar) / 0.53);
}
export function hzYearDays(mSolar) {
  const l = starLum(mSolar);
  const rMid = Math.sqrt(l);
  return Math.sqrt((rMid * rMid * rMid) / Math.max(0.08, mSolar)) * 365.256;
}
