export function compute({ semiMajorAu, planetMassEarth, eccent }) {
  const aKm = Math.max(0.05, Number(semiMajorAu)) * 149597870.7; // km
  const mEarth = Math.max(0.001, Number(planetMassEarth));
  const e = Math.max(0, Math.min(0.85, Number(eccent)));
  const sunOverEarth = 332946.0;
  const hillKm = aKm * (1 - e) * Math.cbrt(mEarth / (3 * sunOverEarth));
  const hillMkm = hillKm / 1e6; // million km
  const stableMoonMkm = 0.489 * hillMkm; // Hamilton & Burns (1991) prograde stability limit
  const lunarDists = hillKm / 384400; // multiples of Earth-Moon distance
  return { hillKm, hillMkm, stableMoonMkm, lunarDists };
}
