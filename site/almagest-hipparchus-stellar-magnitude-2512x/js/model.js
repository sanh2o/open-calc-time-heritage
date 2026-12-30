export function compute({ deltaMag = 5 } = {}) {
  const dm = Math.max(0, Math.min(40, Number.isFinite(Number(deltaMag)) ? Number(deltaMag) : 5));
  const fluxRatio = Math.pow(10, 0.4 * dm);
  const log10Ratio = 0.4 * dm;
  const pctFainter = (1 / fluxRatio) * 100;
  return { fluxRatio, log10Ratio, pctFainter, stepsOf2512: dm };
}
