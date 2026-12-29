export function compute({ floodCubits, popMillions, siltYieldTonHa }) {
  const c = Math.max(8, Math.min(22, Number(floodCubits))); // royal cubits (0.524 m)
  const pop = Math.max(0.5, Number(popMillions)); // millions
  const yld = Math.max(0.5, Number(siltYieldTonHa)); // tonnes grain / ha
  const stageM = c * 0.524;
  // Floodplain terraces fill from 9.5 cubits (0%) to 16.0 cubits (100% of 1.6 M ha)
  const inundFrac = Math.max(0, Math.min(1, (c - 9.5) / 6.5));
  // Above 16.0 cubits, dike breaches & delayed drainage cut harvestable area 16%/cubit
  const damageLoss = c > 16 ? Math.min(0.75, 0.16 * (c - 16)) : 0;
  const harvestMha = 1.6 * inundFrac * (1 - damageLoss);
  const grainMt = harvestMha * yld;
  const grainKgCap = (grainMt * 1000) / pop; // kg grain per person / yr
  const subsistRatio = grainKgCap / 250; // 250 kg/person/yr subsistence threshold
  return { stageM, inundFrac, grainMt, grainKgCap, subsistRatio };
}
