export function compute({ trueAgeGyr, pbLossPct }) {
  const t = Math.max(0.01, Math.min(4.60, Number(trueAgeGyr))); // Gyr
  const loss = Math.max(0, Math.min(80, Number(pbLossPct))) / 100;
  const lam238 = Math.LN2 / 4.4683; // Gyr^-1 (238U -> 206Pb)
  const lam235 = Math.LN2 / 0.7038; // Gyr^-1 (235U -> 207Pb)
  const retain = 1 - loss;
  const r206 = retain * (Math.exp(lam238 * t) - 1);
  const r207 = retain * (Math.exp(lam235 * t) - 1);
  const age238Gyr = Math.log(1 + r206) / lam238;
  const age235Gyr = Math.log(1 + r207) / lam235;
  const discordance = age235Gyr > 0 ? (age235Gyr - age238Gyr) / age235Gyr : 0;
  // Radiogenic 207Pb/206Pb ratio (scaled by 1/137.88 present 235U/238U) is invariant to recent Pb loss!
  const pb207Over206 = (r207 / r206) / 137.88;
  return { age238Gyr, age235Gyr, discordance, pb207Over206 };
}
