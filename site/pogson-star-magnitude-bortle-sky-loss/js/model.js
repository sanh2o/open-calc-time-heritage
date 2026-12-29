export function compute({ limitMag, refMag }) {
  const m = Math.max(1.0, Math.min(8.0, Number(limitMag))); // naked-eye limiting mag
  const mRef = Math.max(4.0, Math.min(8.0, Number(refMag))); // reference dark sky mag
  // Pogson (1856) exact brightness factor: 100^(Delta_m / 5) = 10^(0.4 * Delta_m)
  const fluxMult = Math.pow(10, 0.4 * (mRef - m));
  // Empirical single-hemisphere cumulative star count N(<=m) = 3.15 * 10^(0.485 * m)
  const visibleStars = 3.15 * Math.pow(10, 0.485 * m);
  const refStars = 3.15 * Math.pow(10, 0.485 * mRef);
  const keptFrac = visibleStars / refStars;
  const lostFrac = Math.max(0, 1 - keptFrac);
  return { fluxMult, visibleStars, keptFrac, lostFrac };
}
