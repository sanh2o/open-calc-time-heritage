export function lockTimeGyr(aAu, mStar = 1.0, refGyr = 100) {
  return refGyr * Math.pow(Math.max(0.01, aAu), 6) / Math.pow(Math.max(0.05, mStar), 2);
}
