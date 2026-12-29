function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function terminates(k, base) {
  let rem = k;
  while (true) {
    const g = gcd(rem, base);
    if (g === 1) break;
    rem = Math.floor(rem / g);
  }
  return rem === 1;
}
export function compute({ base, maxDenom }) {
  const B = Math.max(2, Math.round(Number(base)));
  const M = Math.max(5, Math.round(Number(maxDenom)));
  let cleanCount = 0;
  for (let k = 2; k <= M; k++) if (terminates(k, B)) cleanCount++;
  let divisors = 0;
  for (let d = 1; d <= B; d++) if (B % d === 0) divisors++;
  const cleanShare = cleanCount / (M - 1);
  // Smallest denominator k >= 2 that FAILS to terminate
  let firstFail = 2;
  while (terminates(firstFail, B)) firstFail++;
  return { cleanCount, cleanShare, divisors, firstFail };
}
