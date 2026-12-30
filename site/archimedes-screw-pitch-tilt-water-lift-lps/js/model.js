export function compute({ diamM = 1.0, rpm = 35, tiltDeg = 30 } = {}) {
  const D = Math.max(0.25, Number(diamM) || 1.0);
  const n = Math.max(10, Number(rpm) || 35);
  const th = Math.max(15, Math.min(45, Number(tiltDeg) || 30));
  // Pitch = D; bucket volume ≈ 0.5 * D^3 * fill(tilt) where fill peaks ~0.78 at 20 deg and drops steeply past 35 deg
  const fill = Math.max(0.15, 0.78 * Math.cos((th - 18) * Math.PI / 65));
  const qM3s = (0.5 * Math.pow(D, 3) * fill * n) / 60;
  const flowLps = qM3s * 1000;
  const liftM = 5 * Math.sin(th * Math.PI / 180); // 5 m screw length
  const powerKw = (qM3s * 1000 * 9.80665 * liftM) / (1000 * 0.72); // 72% hyd eff
  return { flowLps, fillPct: fill * 100, liftM, powerKw };
}
