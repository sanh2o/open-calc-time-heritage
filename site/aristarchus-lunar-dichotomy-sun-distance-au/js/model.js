export function compute({ angleDeg = 87.0 } = {}) {
  const th = Math.max(75, Math.min(89.95, Number.isFinite(Number(angleDeg)) ? Number(angleDeg) : 87.0));
  const ratio = 1 / Math.cos((th * Math.PI) / 180);
  const pctOfTrue = (ratio / 389.17) * 100;
  // Timing error in hours corresponding to 90 - th? Sun-Moon angle moves ~0.508 deg/hr
  const offHours = (89.853 - th) / 0.508;
  return { ratio, pctOfTrue, offHours, gapDeg: 90 - th };
}
