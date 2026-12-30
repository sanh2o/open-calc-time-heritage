export function compute({ massKg = 2500, slopeDeg = 7, mu = 0.30 } = {}) {
  const m = Math.max(100, Number.isFinite(Number(massKg)) ? Number(massKg) : 2500);
  const th = Math.max(0, Math.min(35, Number.isFinite(Number(slopeDeg)) ? Number(slopeDeg) : 7)) * Math.PI / 180;
  const f = Math.max(0.1, Math.min(1.0, Number.isFinite(Number(mu)) ? Number(mu) : 0.30));
  const g = 9.80665;
  const forceN = m * g * (Math.sin(th) + f * Math.cos(th));
  const forceKn = forceN / 1000;
  const crew250N = Math.ceil(forceN / 250);
  const gravSharePct = (Math.sin(th) / (Math.sin(th) + f * Math.cos(th))) * 100;
  return { forceKn, crew250N, gravSharePct, fricSharePct: 100 - gravSharePct };
}
