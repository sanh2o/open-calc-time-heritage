export function eotMinutes(dayOfYear) {
  const B = (2 * Math.PI * (dayOfYear - 81)) / 365;
  return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
}
export function eotSwingMinutes() {
  let lo = 99, hi = -99;
  for (let d = 1; d <= 365; d++) {
    const e = eotMinutes(d);
    if (e < lo) lo = e;
    if (e > hi) hi = e;
  }
  return { lo, hi, span: hi - lo };
}
