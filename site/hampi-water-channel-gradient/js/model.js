export function manningFlow({ widthM = 1.2, depthM = 0.65, slope = 0.0006, n = 0.022 } = {}) {
  const areaM2 = widthM * depthM;
  const wettedM = widthM + 2 * depthM;
  const rh = areaM2 / wettedM;
  const velMs = (1 / n) * Math.pow(rh, 2 / 3) * Math.sqrt(slope);
  const dischargeM3s = areaM2 * velMs;
  const mld = dischargeM3s * 86.4;
  return { areaM2, rh, velMs, dischargeM3s, mld, selfCleaning: velMs >= 0.6, peopleEq: (mld * 1e6) / 135 };
}
export function summarizeReaches(d, opts = {}) {
  return d.reaches.map((r) => ({ ...r, ...manningFlow({ widthM: d.width_m, depthM: d.depth_m, slope: r.slope, n: opts.n ?? d.manning_n }) }));
}
