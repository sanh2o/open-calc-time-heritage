// Calibrated to Olympias sea-trial rule of thumb: ~100 W sustained/rower? Actually ~170 rowers -> ~17 kW peak (~100 W/rower) ~9.5 kt
export function galleyPowerKw(knots, kRef = 0.020) {
  return kRef * Math.pow(Math.max(0, knots), 3);
}
export function rowersNeeded(knots, wattsPerRower = 100, kRef = 0.020) {
  return (galleyPowerKw(knots, kRef) * 1000) / Math.max(20, wattsPerRower);
}
export function speedFromCrew(rowers, wattsPerRower = 100, kRef = 0.020) {
  const kw = (rowers * wattsPerRower) / 1000;
  return Math.cbrt(kw / kRef);
}
