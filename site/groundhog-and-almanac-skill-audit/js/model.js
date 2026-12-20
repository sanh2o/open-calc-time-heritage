export function skillScore(accPct, baseRatePct = 50) {
  const err = 1 - accPct / 100;
  const baseErr = Math.max(0.01, 1 - baseRatePct / 100);
  const heidkeVsCoin = (accPct - 50) / 50;
  const skillVsBase = 1 - err / baseErr;
  return { accPct, baseRatePct, heidkeVsCoin, skillVsBase, beatsCoin: accPct > 50, beatsBase: accPct > baseRatePct };
}
