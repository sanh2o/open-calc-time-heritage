export function compute({ velKms = 1000, radiusMpc = 1.0, lightBillion = 100000 } = {}) {
  const v = Math.max(5, Number.isFinite(Number(velKms)) ? Number(velKms) : 1000);
  const R = Math.max(0.000005, Number.isFinite(Number(radiusMpc)) ? Number(radiusMpc) : 1.0);
  const L12 = Math.max(0.0001, Number.isFinite(Number(lightBillion)) ? Number(lightBillion) : 100000) / 1000; // in 10^12 Lsun
  // M_vir (in 10^12 Msun) = 5 * R(Mpc) * v(km/s)^2 / G  with G = 4.3009e-9 Mpc*(km/s)^2/Msun
  const mass1e12 = (5 * R * v * v) / 4.3009e3; // 4.3009e-9 * 1e12 = 4300.9
  const mlRatio = mass1e12 / L12;
  return { mass1e12, mlRatio, logMass: Math.log10(mass1e12 * 1e12) };
}
