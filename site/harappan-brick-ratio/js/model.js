export function bondMetrics({ h, w, l, joint = 0 }) {
  const effW = w + joint;
  const effL = l + joint;
  const effH = h + joint;
  const planMismatchCm = Math.abs(effL - 2 * effW);
  const elevMismatchCm = Math.abs(effW - 2 * effH);
  const planErrPct = planMismatchCm / Math.max(1e-6, effL);
  const elevErrPct = elevMismatchCm / Math.max(1e-6, effW);
  const closesEnglishBond = planErrPct < 0.03;
  const closesCourseHeight = elevErrPct < 0.03;
  const cornerOverlapCm = effL - effW;
  const cutsPerCorner = closesEnglishBond ? 0 : 1;
  const bondScore = Math.max(0, 100 * (1 - 0.6 * Math.min(1, planErrPct * 3) - 0.4 * Math.min(1, elevErrPct * 3)));
  return { effH, effW, effL, planMismatchCm, elevMismatchCm, planErrPct, elevErrPct, closesEnglishBond, closesCourseHeight, cornerOverlapCm, cutsPerCorner, bondScore };
}
