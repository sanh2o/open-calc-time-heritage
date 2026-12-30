export function compute({ rateMmYr, years }) {
  const r = Math.max(0.1, Number(rateMmYr));
  const t = Math.max(100, Number(years));
  const riseM = (r * t) / 1000;
  // Ancient Egyptian Royal Cubit = 0.524 m
  const royalCubits = riseM / 0.524;
  const riseCmPerCentury = r * 10;
  return { riseM, royalCubits, riseCmPerCentury, riseFt: riseM * 3.28084 };
}
