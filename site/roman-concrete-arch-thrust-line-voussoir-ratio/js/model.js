export function archHorizontalThrust(totalLoadW, spanL, riseF) {
  // Uniform load w = totalLoadW / spanL -> H = w*L^2/(8*f) = W*L/(8*f)
  return (totalLoadW * spanL) / (8 * Math.max(0.05 * spanL, riseF));
}
export function archThrustRatio(riseOverSpan) {
  return 1 / (8 * Math.max(0.05, riseOverSpan));
}
export function minPierAngleDeg(riseOverSpan) {
  const hOverV = archThrustRatio(riseOverSpan) / 0.5;
  return (Math.atan(hOverV) * 180) / Math.PI;
}
