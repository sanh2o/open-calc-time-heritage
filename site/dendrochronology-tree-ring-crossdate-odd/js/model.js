export function singlePosCollision(lenBits) {
  return Math.pow(0.5, lenBits);
}
export function expectedFalseMatches(lenBits, masterYears = 1000) {
  const trials = Math.max(1, masterYears - lenBits);
  return trials * singlePosCollision(lenBits);
}
export function minRingsForOdds(targetProb, masterYears = 1000) {
  return Math.ceil(Math.log2(masterYears / Math.max(1e-18, targetProb)));
}
