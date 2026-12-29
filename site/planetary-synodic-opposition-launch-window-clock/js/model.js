export function compute({ p1Days, p2Days }) {
  const P1 = Math.max(10, Number(p1Days));
  const P2 = Math.max(10, Number(p2Days));
  const diff = Math.abs(1 / P1 - 1 / P2);
  const synodicDays = diff > 1e-6 ? 1 / diff : 1e6;
  const synodicYr = synodicDays / 365.256;
  const windowsPerDecade = 3652.56 / synodicDays;
  const relDegPerDay = 360 / synodicDays;
  return { synodicDays, synodicYr, windowsPerDecade, relDegPerDay };
}
