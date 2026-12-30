export function compute({ cardCm, stringCm, slipMm }) {
  const h = Math.max(2, Number(cardCm));
  const L = Math.max(5, Number(stringCm));
  const dL = Math.max(0.1, Number(slipMm)) / 10; // cm
  const latDeg = (2 * Math.atan(h / (2 * L)) * 180) / Math.PI;
  const latErrLo = (2 * Math.atan(h / (2 * (L + dL))) * 180) / Math.PI;
  const errDeg = Math.abs(latDeg - latErrLo);
  const errNm = errDeg * 60; // 1 deg latitude = 60 nautical miles
  const errKm = errNm * 1.852;
  return { latDeg, errDeg, errNm, errKm };
}
