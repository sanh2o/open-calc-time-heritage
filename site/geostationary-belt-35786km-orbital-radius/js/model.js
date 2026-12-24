const MU_E = 398600.4418, RE = 6371, C_KMS = 299792.458;
export function orbitPeriodH(altKm) {
  const r = RE + Math.max(100, altKm);
  return (2 * Math.PI * Math.sqrt((r * r * r) / MU_E)) / 3600;
}
export function orbitSpeedKms(altKm) {
  return Math.sqrt(MU_E / (RE + Math.max(100, altKm)));
}
export function zenithRttMs(altKm) {
  return (2 * Math.max(0, altKm) / C_KMS) * 1000;
}
