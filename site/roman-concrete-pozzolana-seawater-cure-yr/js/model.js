export function compute({ coverMm, diffIndex, rebarFree }) {
  const xM = Math.max(15, Number(coverMm)) / 1000; // meters
  const D = Math.max(0.2, Number(diffIndex)) * 1e-12; // m2/s
  const rf = Number(rebarFree) >= 0.5 ? 1 : 0;
  // Fick's 2nd law calibrated constant for C_crit/C_s ≈ 0.25 => (x / (1.62*sqrt(D)))^2
  const secToInit = Math.pow(xM / (1.62 * Math.sqrt(D)), 2);
  const yearsRebar = secToInit / (365.25 * 86400);
  const serviceYears = rf ? 2000 : yearsRebar;
  return { yearsToChloride: yearsRebar, serviceYears, ratioVs50: serviceYears / 60 };
}
