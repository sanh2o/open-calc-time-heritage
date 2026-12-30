export function compute({ paleodoseGy, dryDoseMgyYr, soilWaterPct }) {
  const De = Math.max(0.5, Number(paleodoseGy));
  const dryRate = Math.max(0.5, Number(dryDoseMgyYr)); // mGy/yr
  const W = Math.max(0, Math.min(0.5, Number(soilWaterPct) / 100));
  // Zimmerman (1971) typical beta/gamma moisture attenuation factor ~1.14*W
  const effRate = dryRate / (1 + 1.14 * W);
  const dryAgeYr = (De * 1000) / dryRate;
  const wetAgeYr = (De * 1000) / effRate;
  const ageShiftYr = wetAgeYr - dryAgeYr;
  const shiftPct = ageShiftYr / dryAgeYr;
  return { effRate, dryAgeYr, wetAgeYr, ageShiftYr, shiftPct };
}
