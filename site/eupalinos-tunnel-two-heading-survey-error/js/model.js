export function compute({ lengthM, angErrDeg, dogLegM }) {
  const L = Math.max(100, Number(lengthM)); // m total tunnel length
  const dTheta = Math.max(0.0001, Number(angErrDeg)); // deg heading azimuth error per portal
  const hook = Math.max(0.5, Number(dogLegM)); // m intentional lateral dog-leg search sweep
  const halfL = L / 2;
  const singleDriftM = halfL * Math.tan((dTheta * Math.PI) / 180);
  const maxMissM = 2 * singleDriftM; // worst-case opposite-sign lateral miss
  const rmsMissM = Math.SQRT2 * singleDriftM; // independent Gaussian RMS miss
  const captureMargin = hook / Math.max(1e-6, maxMissM); // >= 1.0 guarantees intersection
  return { singleDriftM, rmsMissM, maxMissM, captureMargin };
}
