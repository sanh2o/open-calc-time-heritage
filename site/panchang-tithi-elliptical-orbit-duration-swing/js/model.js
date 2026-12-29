export function compute({ moonAnomDeg, earthAnomDeg, tithiStepDeg }) {
  const vm = (Number(moonAnomDeg) * Math.PI) / 180; // Moon true anomaly from perigee
  const vs = (Number(earthAnomDeg) * Math.PI) / 180; // Earth true anomaly from perihelion
  const step = Math.max(1, Number(tithiStepDeg)); // 12 deg = Tithi, 13.333 deg = Nakshatra
  const nM = 360 / 27.321661; // deg/day mean sidereal lunar motion
  const eM = 0.0549;
  const nS = 360 / 365.25636; // deg/day mean solar motion
  const eS = 0.01671;
  // Exact Kepler 2nd-law instantaneous angular velocity
  const wM = nM * Math.pow(1 + eM * Math.cos(vm), 2) / Math.pow(1 - eM * eM, 1.5);
  const wS = nS * Math.pow(1 + eS * Math.cos(vs), 2) / Math.pow(1 - eS * eS, 1.5);
  const relDegDay = Math.max(1, wM - wS);
  const durHr = (step / relDegDay) * 24;
  const diffVs24h = durHr - 24.0;
  return { wM, relDegDay, durHr, diffVs24h };
}
