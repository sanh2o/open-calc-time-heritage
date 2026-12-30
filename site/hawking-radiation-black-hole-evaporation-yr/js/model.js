export function compute({ logMassKg = 30.3 } = {}) {
  const lm = Math.max(6, Math.min(42, Number.isFinite(Number(logMassKg)) ? Number(logMassKg) : 30.3));
  // Exact T_H = 1.227e23 / M(kg) K  => log10(T_H) = 23.089 - lm
  const logTempK = 23.0888 - lm;
  // Exact t_evap = 5120*pi*G^2*M^3 / (hbar*c^4) = 8.41e-17 * M^3 sec = 2.665e-24 * M^3 yr
  const logYears = -23.574 + 3 * lm;
  // Compare to universe age 13.8 Gyr = 10^10.14 yr
  const logVsUniverse = logYears - 10.14;
  return { logTempK, logYears, logVsUniverse, tempKLow: Math.pow(10, Math.min(20, logTempK)) };
}
