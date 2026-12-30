export function compute({ semiMajorAu = 17.8, ecc = 0.967 } = {}) {
  const a = Math.max(0.2, Number(semiMajorAu) || 17.8);
  const e = Math.max(0, Math.min(0.995, Number(ecc) || 0));
  const vEarth = 29.7847; // km/s at 1 AU circular orbit
  const rPeri = a * (1 - e);
  const rAph = a * (1 + e);
  const vPeriKms = vEarth * Math.sqrt(2 / rPeri - 1 / a);
  const vAphKms = vEarth * Math.sqrt(2 / rAph - 1 / a);
  const speedRatio = vPeriKms / vAphKms;
  return { rPeri, rAph, vPeriKms, vAphKms, speedRatio };
}
