// Pure ES module model for rahu-kaal-clock-vs-sun.

export function fmtTimeMin(min) {
  const m = ((Math.round(min) % 1440) + 1440) % 1440;
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function solarRahuKaal(srMin, ssMin, slot) {
  const dayLen = ssMin - srMin;
  const part = dayLen / 8;
  const start = srMin + (slot - 1) * part;
  const end = start + part;
  return { start, end, duration: part, dayLen };
}

export function compareClockVsSun(city, monthIdx, weekdayObj) {
  const sr = city.monthly_sr[monthIdx];
  const ss = city.monthly_ss[monthIdx];
  const sun = solarRahuKaal(sr, ss, weekdayObj.slot);
  const clkStart = weekdayObj.clk_start;
  const clkEnd = weekdayObj.clk_end;
  const overlap = Math.max(0, Math.min(sun.end, clkEnd) - Math.max(sun.start, clkStart));
  const overlapPct = sun.duration > 0 ? overlap / sun.duration : 0;
  const startErrMin = clkStart - sun.start; // + means clock starts late
  const endErrMin = clkEnd - sun.end;
  return {
    sr,
    ss,
    sun,
    clkStart,
    clkEnd,
    overlapMin: overlap,
    overlapPct,
    mismatchMin: sun.duration - overlap,
    startErrMin,
    endErrMin,
    absStartErrMin: Math.abs(startErrMin),
  };
}

export function sortByError(cities) {
  return [...cities].sort((a, b) => b.mean_abs_start_err_min - a.mean_abs_start_err_min);
}
