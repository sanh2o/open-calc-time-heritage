export function compute({ latDeg, declinationDeg }) {
  const phi = (Math.max(0, Math.min(60, Number(latDeg))) * Math.PI) / 180;
  const dec = (Math.max(0, Math.min(30, Number(declinationDeg))) * Math.PI) / 180;
  // Exact flat-horizon rise azimuth north of due East: sin(AzN) = sin(dec)/cos(phi)
  const ratio = Math.min(0.9999, Math.sin(dec) / Math.max(0.01, Math.cos(phi)));
  const azNorthOfEastDeg = (Math.asin(ratio) * 180) / Math.PI;
  const compassBearingDeg = 90 - azNorthOfEastDeg;
  const totalAnnualArcDeg = 2 * azNorthOfEastDeg;
  return { azNorthOfEastDeg, compassBearingDeg, totalAnnualArcDeg };
}
