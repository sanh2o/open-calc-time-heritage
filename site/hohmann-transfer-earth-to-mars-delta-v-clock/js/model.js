const AU_KM = 149597870.7;
const MU_SUN = 1.3271244e11;
export function hohmann(r1Au, r2Au) {
  const r1 = r1Au * AU_KM, r2 = r2Au * AU_KM;
  const a = 0.5 * (r1 + r2);
  const v1 = Math.sqrt(MU_SUN / r1), v2 = Math.sqrt(MU_SUN / r2);
  const vt1 = Math.sqrt(MU_SUN * (2 / r1 - 1 / a));
  const vt2 = Math.sqrt(MU_SUN * (2 / r2 - 1 / a));
  const dv1 = Math.abs(vt1 - v1), dv2 = Math.abs(v2 - vt2);
  const days = (Math.PI * Math.sqrt((a * a * a) / MU_SUN)) / 86400;
  const t1 = Math.pow(r1Au, 1.5) * 365.256, t2 = Math.pow(r2Au, 1.5) * 365.256;
  const synDays = Math.abs(r1Au - r2Au) < 1e-6 ? 0 : 1 / Math.abs(1 / t1 - 1 / t2);
  return { dv1, dv2, dvTotal: dv1 + dv2, days, synDays };
}
