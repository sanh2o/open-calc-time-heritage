export function compute({ rowPitchM, distM, soundMs }) {
  const d = Math.max(0.4, Number(rowPitchM));
  const r = Math.max(10, Number(distM));
  const c = Math.max(320, Number(soundMs));
  // Primary grazing-angle Bragg destructive-interference frequency
  const braggNotchHz = c / (2 * d);
  const wavelengthM = 2 * d;
  // Inverse-square drop from 1 m reference (dB)
  const geoLossDb = 20 * Math.log10(r);
  const cutoffBandHz = braggNotchHz * 2.2;
  return { braggNotchHz, wavelengthM, geoLossDb, cutoffBandHz };
}
