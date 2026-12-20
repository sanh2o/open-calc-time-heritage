export function dayLengthHrs(latDeg, declDeg) {
  const rad = Math.PI / 180;
  const x = -Math.tan(latDeg * rad) * Math.tan(declDeg * rad);
  if (x <= -1) return 24.0;
  if (x >= 1) return 0.0;
  return (2 * Math.acos(x) / rad) / 15.0;
}
export function cycleSwing(latDeg, { twilightHrs = 1.3 } = {}) {
  const winterSun = dayLengthHrs(latDeg, -23.44);
  const summerSun = dayLengthHrs(latDeg, 23.44);
  const minFast = Math.max(0, winterSun + twilightHrs);
  const maxFast = Math.min(24, summerSun + twilightHrs);
  return { latDeg, winterSun, summerSun, minFast, maxFast, swingHrs: maxFast - minFast };
}
