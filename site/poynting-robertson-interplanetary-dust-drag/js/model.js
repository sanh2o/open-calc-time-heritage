export function compute({ radiusUm = 10, startAu = 1.0 } = {}) {
  const s = Math.max(0.5, Number(radiusUm) || 10); // microns
  const a = Math.max(0.2, Number(startAu) || 1.0); // AU
  // Classic PR spiral time for absorbing grain rho=2500 kg/m3: t_yr ≈ 400 * rho(g/cm3) * s(um) * a(AU)^2 * (1.75 coeff check)
  // Exact: t = (4*pi*c^2 * rho * s * a^2) / (3 * L_sun) -> for rho=2500, s=1um, a=1AU => ~1,750 yr
  const tYears = 1750 * s * a * a;
  const tMyr = tYears / 1e6;
  return { tYears, tMyr, logYears: Math.log10(tYears), ratioVsEarth10: tYears / 17500 };
}
