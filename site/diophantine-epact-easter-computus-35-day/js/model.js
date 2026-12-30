export function compute({ year, windowSpan }) {
  const Y = Math.max(1583, Math.min(2500, Math.round(Number(year))));
  // Exact Anonymous Gregorian (Meeus/Jones/Butcher) algorithm
  const a = Y % 19;
  const b = Math.floor(Y / 100);
  const c = Y % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3=Mar, 4=Apr
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  // Offset from March 22 (Day 1 = Mar 22, Day 35 = Apr 25)
  const dayOffset = month === 3 ? (day - 21) : (day + 10);
  const goldenNum = a + 1;
  return { month, day, dayOffset, goldenNum, daysFromMar21: dayOffset };
}
