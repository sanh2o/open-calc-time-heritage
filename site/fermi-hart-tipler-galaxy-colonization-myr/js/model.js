export function compute({ speedPctC = 1.0, galaxyKly = 100 } = {}) {
  const beta = Math.max(0.00002, Math.min(0.95, (Number.isFinite(Number(speedPctC)) ? Number(speedPctC) : 1.0) / 100));
  const dLy = Math.max(1, Number.isFinite(Number(galaxyKly)) ? Number(galaxyKly) : 100) * 1000;
  const crossMyr = (dLy / beta) / 1e6;
  const pctOfUniverse = (crossMyr / 13800) * 100;
  const earthToAlphaYr = 4.37 / beta;
  return { crossMyr, pctOfUniverse, earthToAlphaYr, logCrossMyr: Math.log10(crossMyr) };
}
