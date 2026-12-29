export function compute({ latDeg, refracArcmin, sunRadiusArcmin }) {
  const phi = (Math.min(72, Math.max(0, Number(latDeg))) * Math.PI) / 180;
  const R0 = Math.max(0, Number(refracArcmin)); // arcminutes standard horizon refraction (~34')
  const rSun = Math.max(0, Number(sunRadiusArcmin)); // arcminutes solar semi-diameter (~16')
  const rateArcminPerMin = 15 * Math.cos(phi); // vertical Sun speed at equinox (arcmin / min)
  const sunsetDelayMin = (R0 + rSun) / rateArcminPerMin;
  const extraDaylightMin = 2 * sunsetDelayMin; // both sunrise + sunset
  const refracOnlyDayMin = (2 * R0) / rateArcminPerMin;
  // Differential refraction across 32' vertical solar disk (~18% of R0)
  const ovalSquashPct = (0.18 * R0) / 32;
  return { sunsetDelayMin, extraDaylightMin, refracOnlyDayMin, ovalSquashPct };
}
