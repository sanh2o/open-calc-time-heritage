export function gcd(a, b) {
  let x = Math.abs(Math.floor(a)), y = Math.abs(Math.floor(b));
  while (y !== 0) { const t = y; y = x % y; x = t; }
  return x;
}
export function lcm(a, b) {
  return (Math.abs(a) / gcd(a, b)) * Math.abs(b);
}
export function gearStats(a, b) {
  const g = gcd(a, b), L = lcm(a, b);
  return { a, b, gcd: g, lcm: L, cyclesA: L / a, cyclesB: L / b, years365: L / 365 };
}
