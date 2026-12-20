export function tiltAngleDeg(heightM, tiltCm) {
  return (Math.atan((tiltCm / 100) / Math.max(0.1, heightM)) * 180) / Math.PI;
}
export function seismicVsGravityTorqueRatio(heightM, tiltCm, pgaG = 0.20) {
  // Uniform cylinder pivoted at base: gravity tilt torque = m*g*(tilt/2); seismic torque = m*(pga*g)*(H/2)
  const tiltM = tiltCm / 100;
  return (pgaG * heightM) / Math.max(1e-6, tiltM);
}
export function minaretAudit(m, pgaG = 0.20) {
  const angleDeg = tiltAngleDeg(m.height_m, m.tilt_cm);
  const gapIfInwardM = m.clearance_m - m.height_m;
  const torqueRatio = seismicVsGravityTorqueRatio(m.height_m, m.tilt_cm, pgaG);
  return { ...m, angleDeg, gapIfInwardM, reachesTomb: gapIfInwardM < 0, torqueRatio, steersCollapse: torqueRatio < 1.5 };
}
