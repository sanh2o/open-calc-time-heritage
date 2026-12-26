export function stullWetBulbC(tDb, rhPct) {
  const rh = Math.min(100, Math.max(5, rhPct));
  return tDb * Math.atan(0.151977 * Math.sqrt(rh + 8.313659))
    + Math.atan(tDb + rh) - Math.atan(rh - 1.676331)
    + 0.00391838 * Math.pow(rh, 1.5) * Math.atan(0.023101 * rh) - 4.686035;
}
export function stepwellTempC(tDb, rhPct, shade, evapEff) {
  const twb = stullWetBulbC(tDb, rhPct);
  const dep = Math.max(0, tDb - twb);
  return tDb - shade * 2.5 - evapEff * dep;
}
