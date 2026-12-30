export function compute({ massKg, ropeM, angleDeg }) {
  const m = Math.max(100, Number(massKg));
  const L = Math.max(1, Number(ropeM));
  const rad = (Math.max(10, Math.min(80, Number(angleDeg))) * Math.PI) / 180;
  const g = 9.80665;
  const dropM = L * (1 - Math.cos(rad));
  const impactMs = Math.sqrt(2 * g * dropM);
  const keKj = (m * g * dropM) / 1000;
  // Average stopping force over 0.04 m timber/gate crush distance
  const avgForceKn = keKj / 0.04;
  return { dropM, impactMs, keKj, avgForceKn };
}
