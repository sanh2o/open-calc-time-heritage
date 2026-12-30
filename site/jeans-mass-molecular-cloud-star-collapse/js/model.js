export function compute({ tempK = 10, logN = 4 } = {}) {
  const T = Math.max(5, Math.min(500, Number.isFinite(Number(tempK)) ? Number(tempK) : 10));
  const ln = Math.max(1, Math.min(8, Number.isFinite(Number(logN)) ? Number(logN) : 4));
  const n = Math.pow(10, ln); // H2 cm^-3
  // Standard molecular-hydrogen Jeans mass benchmark: M_J ≈ 5.4 * (T/10)^1.5 * (n/1e4)^-0.5 solar masses
  const mJeansSolar = 5.4 * Math.pow(T / 10, 1.5) * Math.pow(n / 1e4, -0.5);
  return { mJeansSolar, logMass: Math.log10(mJeansSolar), ratioTo10K: mJeansSolar / 5.4 };
}
