export function compute({ orbKms = 29.78 } = {}) {
  const v = Math.max(0, Number.isFinite(Number(orbKms)) ? Number(orbKms) : 29.78);
  const c = 299792.458;
  const rad = Math.atan(v / c);
  const arcsec = rad * (180 * 3600 / Math.PI);
  const fullSwingArcsec = 2 * arcsec;
  return { arcsec, fullSwingArcsec, betaPpm: (v / c) * 1e6, vKms: v };
}
