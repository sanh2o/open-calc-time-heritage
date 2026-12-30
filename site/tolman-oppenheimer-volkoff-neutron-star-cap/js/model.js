export function compute({ massSolar = 1.4, radiusKm = 12 } = {}) {
  const M = Math.max(0.8, Math.min(4.0, Number.isFinite(Number(massSolar)) ? Number(massSolar) : 1.4));
  const R = Math.max(6.0, Math.min(20.0, Number.isFinite(Number(radiusKm)) ? Number(radiusKm) : 12));
  const rSchwKm = 2.953 * M; // exact 2GM/c^2 in km for solar masses
  const compact = rSchwKm / R; // 2GM/(Rc^2); Buchdahl hard GR cap = 8/9 = 0.8889!
  const vEscFracC = Math.sqrt(Math.min(1, compact));
  const bhLikely = M > 2.2 || compact >= 8 / 9 ? 1 : 0;
  return { rSchwKm, compact, vEscFracC, bhLikely };
}
