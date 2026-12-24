export const C_KM_S = 299792.458;
export function oneWayMin(distKm) { return Math.max(0, distKm) / (C_KM_S * 60); }
export function rttMin(distKm) { return 2 * oneWayMin(distKm); }
