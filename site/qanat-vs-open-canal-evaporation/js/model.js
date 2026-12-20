export function transitLoss(d, lenKm, { openEvapMm = d.open_evap_mm_day } = {}) {
  const areaM2 = lenKm * 1000 * d.width_m;
  const openLossMld = (areaM2 * (openEvapMm / 1000)) / 1000;
  const qanatLossMld = (areaM2 * (d.qanat_evap_mm_day / 1000)) / 1000;
  const openLossPct = Math.min(100, (openLossMld / d.flow_mld) * 100);
  const qanatLossPct = Math.min(100, (qanatLossMld / d.flow_mld) * 100);
  const savedMld = Math.max(0, openLossMld - qanatLossMld);
  return { lenKm, areaM2, openLossMld, qanatLossMld, openLossPct, qanatLossPct, savedMld };
}
