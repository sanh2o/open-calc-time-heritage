export function compute({ spanM, riseM, vaultTons, wallH }) {
  const L = Math.max(4, Number(spanM));
  const f = Math.max(1.5, Number(riseM));
  const W = Math.max(10, Number(vaultTons));
  const Hw = Math.max(5, Number(wallH));
  // Three-hinge parabolic arch horizontal thrust H = W * L / (8 * f)
  const thrustTons = (W * L) / (8 * f);
  const thrustRatio = thrustTons / W;
  // Minimum buttress dead weight at friction mu=0.55 to resist sliding safely (FS=2)
  const minButtressTons = (thrustTons * 2.0) / 0.55;
  // Overturning moment at wall base (ton-meters)
  const overturnTm = thrustTons * Hw;
  return { thrustTons, thrustRatio, minButtressTons, overturnTm };
}
