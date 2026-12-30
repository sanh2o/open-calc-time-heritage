export function compute({ angleErrDeg, distKm }) {
  const deg = Math.max(0.005, Number(angleErrDeg));
  const L = Math.max(0.2, Number(distKm)) * 1000; // meters
  const rad = (deg * Math.PI) / 180;
  const driftM = L * Math.sin(rad);
  const arcmin = deg * 60;
  // Relative 1-in-N precision ratio
  const oneInN = Math.round(1 / Math.max(1e-9, Math.sin(rad)));
  return { driftM, arcmin, oneInN, driftPerKmM: driftM / (L / 1000) };
}
