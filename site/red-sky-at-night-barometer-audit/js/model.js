export function loreLift(r) {
  const liftPp = r.hit_pct - r.base_pct;
  const skill = liftPp / Math.max(1, 100 - r.base_pct);
  return { ...r, liftPp, skill, works: liftPp > 5 };
}
