export function compute({ latDeg, trueAreaMkm2 }) {
  const phi = (Math.max(-85, Math.min(85, Number(latDeg))) * Math.PI) / 180;
  const trueA = Math.max(0.05, Number(trueAreaMkm2)); // million km^2
  const linearStretch = 1 / Math.cos(phi);
  const areaInflation = linearStretch * linearStretch; // sec^2(phi)
  const mapAreaMkm2 = trueA * areaInflation;
  const excessPct = areaInflation - 1;
  return { linearStretch, areaInflation, mapAreaMkm2, excessPct };
}
