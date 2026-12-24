export function reentryMWm2(vKms, rnM = 2.0, rho = 0.001) {
  const k = 1.7415e-4;
  const v = Math.max(0, vKms) * 1000;
  return (k * Math.sqrt(Math.max(1e-8, rho) / Math.max(0.02, rnM)) * v * v * v) / 1e6;
}
