// Fraction of total drain time elapsed when level drops from 1.0 to hFrac
export function cylElapsedFrac(hFrac) {
  return 1 - Math.sqrt(Math.max(0, hFrac));
}
export function idealElapsedFrac(hFrac) {
  return 1 - Math.max(0, hFrac);
}
export function idealRadiusRatio(hFrac) {
  return Math.pow(Math.max(0, hFrac), 0.25);
}
export function cylClockErrorPct(hFrac) {
  // Error vs linear equal-spaced tick marks (% of total clock time)
  return (cylElapsedFrac(hFrac) - idealElapsedFrac(hFrac)) * 100;
}
