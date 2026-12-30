export function compute({ tempK = 10, logNumDens = 4 } = {}) {
  const T = Math.max(5, Number(tempK) || 10);
  const n = Math.pow(10, Math.max(1, Math.min(7, Number(logNumDens) || 4))); // H2 cm^-3
  // Standard molecular hydrogen Jeans mass approx (M_sun): ~ 1.0 * (T/10)^1.5 * (n/1e4)^-0.5
  const mjSolar = Math.pow(T / 10, 1.5) * Math.pow(n / 1e4, -0.5);
  // Free-fall collapse time (Myr) ~ 0.34 / sqrt(n / 1e4)
  const tFreeFallMyr = 0.34 / Math.sqrt(n / 1e4);
  const soundMs = Math.sqrt((1.4 * 1.3806e-23 * T) / (2.33 * 1.6726e-27));
  return { mjSolar, tFreeFallMyr, soundMs, logMj: Math.log10(mjSolar) };
}
