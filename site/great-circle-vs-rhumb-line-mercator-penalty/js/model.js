const R = 6371.0;
const rad = (d) => (d * Math.PI) / 180;
export function greatCircleKm(lat1, lon1, lat2, lon2) {
  const p1 = rad(lat1), p2 = rad(lat2), dp = rad(lat2 - lat1), dl = rad(lon2 - lon1);
  const a = Math.sin(dp / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));
}
export function rhumbLineKm(lat1, lon1, lat2, lon2) {
  const p1 = rad(lat1), p2 = rad(lat2), dp = p2 - p1;
  let dl = Math.abs(rad(lon2 - lon1));
  if (dl > Math.PI) dl = 2 * Math.PI - dl;
  const dPsi = Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
  const q = Math.abs(dPsi) > 1e-12 ? dp / dPsi : Math.cos(p1);
  return Math.sqrt(dp * dp + q * q * dl * dl) * R;
}
