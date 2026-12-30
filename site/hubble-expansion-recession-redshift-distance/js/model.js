export function compute({ z = 0.10, h0 = 70 } = {}) {
  const red = Math.max(0.001, Math.min(0.6, Number.isFinite(Number(z)) ? Number(z) : 0.10));
  const H = Math.max(55, Math.min(85, Number.isFinite(Number(h0)) ? Number(h0) : 70));
  const c = 299792.458; // km/s
  const vKms = red * c; // linear Hubble-regime approximation
  const distMpc = vKms / H;
  const distGly = (distMpc * 3.26156) / 1000;
  const hubbleTimeGyr = 977.8 / H;
  return { vKms, distMpc, distGly, hubbleTimeGyr };
}
