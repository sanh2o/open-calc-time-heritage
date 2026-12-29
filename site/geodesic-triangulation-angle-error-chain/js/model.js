export function compute({ nTriangles, legKm, angleArcsec, apexDeg }) {
  const N = Math.max(1, Number(nTriangles));
  const L = Math.max(1, Number(legKm)); // km average triangle side
  const sigArcsec = Math.max(0.1, Number(angleArcsec));
  const alphaDeg = Math.max(5, Math.min(120, Number(apexDeg)));
  const alpha = (alphaDeg * Math.PI) / 180;
  const beta = ((90 - alphaDeg / 2) * Math.PI) / 180; // symmetric isosceles base angle
  const cotA = 1 / Math.tan(alpha);
  const cotB = 1 / Math.tan(beta);
  // Exact USCGS Strength-of-Figure root factor (normalized to exact 1.0 at 60 deg equilateral!)
  const strengthFactor = Math.sqrt(cotA * cotA + cotB * cotB + cotA * cotB);
  const sigRad = (sigArcsec * Math.PI) / (180 * 3600);
  const arcKm = N * L;
  const rmsErrorM = (L * 1000) * sigRad * strengthFactor * Math.sqrt(N);
  const ppmError = (rmsErrorM / (arcKm * 1000)) * 1e6;
  return { arcKm, strengthFactor, rmsErrorM, ppmError };
}
