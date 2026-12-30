export function compute({ tempK = 9600 } = {}) {
  const T = Math.max(3000, Math.min(35000, Number.isFinite(Number(tempK)) ? Number(tempK) : 9600));
  // Exact Saha for pure H at fixed total particle density n = 1e20 m^-3 (stellar photosphere order)
  const kB = 1.380649e-23, me = 9.1093837e-31, h = 6.62607015e-34;
  const chi = 13.5984 * 1.602176634e-19;
  const n = 1e20;
  const rhs = (Math.pow((2 * Math.PI * me * kB * T) / (h * h), 1.5) / n) * Math.exp(-chi / (kB * T));
  // Solve x^2 / (1 - x) = rhs => x = (-rhs + sqrt(rhs^2 + 4*rhs)) / 2
  const x = rhs > 1e6 ? 1 : (-rhs + Math.sqrt(rhs * rhs + 4 * rhs)) / 2;
  return { ionPct: x * 100, neutralPct: (1 - x) * 100, logRhs: Math.log10(Math.max(1e-20, rhs)) };
}
