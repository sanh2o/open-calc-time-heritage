export function compute({ freqHz, refDiamM, refMassT }) {
  const f = Math.max(50, Number(freqHz));
  const fRef = 261.63; // C4 reference bell
  const scale = fRef / f;
  const diamM = Number(refDiamM) * scale;
  const massT = Number(refMassT) * Math.pow(scale, 3);
  const bronzeCostK = massT * 12; // ~$12k/t bell-metal 78% Cu / 22% Sn casting proxy
  const thicknessCm = diamM * 7.5; // classic soundbow ~7.5% of diameter
  return { scale, diamM, massT, bronzeCostK, thicknessCm };
}
