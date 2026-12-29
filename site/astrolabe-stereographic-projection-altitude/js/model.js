export function compute({ declDeg, eqRadiusMm }) {
  const d = Math.max(-60, Math.min(90, Number(declDeg)));
  const Req = Math.max(20, Number(eqRadiusMm));
  const halfAngleRad = ((90 - d) / 2) * Math.PI / 180;
  const relRadius = Math.tan(halfAngleRad);
  const radiusMm = Req * relRadius;
  // Local areal scale distortion factor = sec^4((90-d)/2) / 4 relative to pole, or relative to equator = (1+relRadius^2)^2 / 4
  const scaleFactor = Math.pow(1 + relRadius * relRadius, 2) / 4;
  return { relRadius, radiusMm, scaleFactor };
}
