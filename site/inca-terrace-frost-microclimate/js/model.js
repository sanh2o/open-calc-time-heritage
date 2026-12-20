export function terraceStats(lv, { lapseBoostC = 0 } = {}) {
  const effDay = lv.day_c + lapseBoostC;
  const effNight = lv.night_c + lapseBoostC * 0.6;
  const frostFree = effNight > 0;
  const nightBufferC = effNight - (-2.0);
  const equivAltDropM = (effDay - 16.0) / 0.0065;
  return { ...lv, effDay, effNight, frostFree, nightBufferC, equivAltDropM };
}
