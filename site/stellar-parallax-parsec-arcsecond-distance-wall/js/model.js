export function compute({ distPc, instrMas }) {
  const d = Math.max(0.5, Number(distPc)); // parsecs
  const sigmaMas = Math.max(0.005, Number(instrMas)); // astrometric error milliarcsec
  const parArcsec = 1 / d;
  const parMas = 1000 / d;
  const distLy = d * 3.26156;
  const snr = parMas / sigmaMas; // detectable cleanly when SNR >= 5
  const horizon5SigPc = 1000 / (5 * sigmaMas);
  return { parArcsec, parMas, distLy, snr, horizon5SigPc };
}
