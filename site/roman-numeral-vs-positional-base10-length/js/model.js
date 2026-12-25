const MAP = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
export function toRoman(n) {
  let rem = Math.max(1, Math.min(3999, Math.floor(n))), out = '';
  for (const [v, sym] of MAP) { while (rem >= v) { out += sym; rem -= v; } }
  return out;
}
export function baseLen(n, base = 10) {
  let x = Math.max(1, Math.floor(n)), d = 1;
  while (x >= base) { x = Math.floor(x / base); d++; }
  return d;
}
export function romanAvgLen(maxN = 3999) {
  let tot = 0;
  for (let i = 1; i <= maxN; i++) tot += toRoman(i).length;
  return tot / maxN;
}
