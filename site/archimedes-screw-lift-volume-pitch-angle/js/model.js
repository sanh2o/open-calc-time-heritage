export function screwFlowLps(dOutM, dInM, pitchM, rpm, fillFrac = 0.45) {
  const area = (Math.PI / 4) * Math.max(0, dOutM * dOutM - dInM * dInM);
  const m3PerSec = area * pitchM * (rpm / 60) * fillFrac;
  return m3PerSec * 1000;
}
export function hydraulicPowerKw(flowLps, liftM) {
  return (flowLps * 9.80665 * Math.max(0, liftM)) / 1000;
}
