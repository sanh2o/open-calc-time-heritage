export function skyFractionLog10(horizonLy, mfpLy = 1e23) {
  const ratio = Math.max(1e-30, horizonLy / mfpLy);
  const f = ratio < 1e-6 ? ratio : 1 - Math.exp(-ratio);
  return Math.log10(Math.max(1e-30, f));
}
