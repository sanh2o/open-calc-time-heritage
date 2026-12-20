export function crowdCapacity(d, pPerM2, { effShare = 0.35, turnovers = 2.5, claimedM = 30.0 } = {}) {
  const usableM2 = d.total_area_ha * 10000 * effShare;
  const instantCapM = (usableM2 * pPerM2) / 1e6;
  const dailyCapM = instantCapM * turnovers;
  const reqTurnoversForClaim = claimedM / Math.max(0.1, instantCapM);
  return { usableM2, instantCapM, dailyCapM, reqTurnoversForClaim, safeForClaim: dailyCapM >= claimedM };
}
export function summarizeBands(d, opts = {}) {
  return d.densities.map((b) => ({ ...b, ...crowdCapacity(d, b.p_per_m2, opts) }));
}
