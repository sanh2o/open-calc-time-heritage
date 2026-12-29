export function compute({ pressBar, nozzleMm, armCm, rpm }) {
  const dP = Math.max(0.05, Number(pressBar)) * 1e5; // Pa gauge
  const dM = Math.max(0.001, Number(nozzleMm) / 1000);
  const R = Math.max(0.03, Number(armCm) / 100);
  const N = Math.max(50, Number(rpm));
  const area2 = 2 * (Math.PI * dM * dM / 4); // 2 opposite nozzles
  const rhoSteam = 0.60 * (1 + Number(pressBar)); // approx kg/m^3
  const vJet = 0.85 * Math.sqrt((2 * dP) / rhoSteam);
  const mDot = rhoSteam * area2 * vJet; // kg/s steam
  const omega = (2 * Math.PI * N) / 60;
  const vRim = omega * R;
  const thrustN = Math.max(0, mDot * Math.max(0, vJet - vRim));
  const torqueNm = thrustN * R;
  const mechWatts = torqueNm * omega;
  const heatInWatts = mDot * 2.26e6; // latent heat vaporization ~2.26 MJ/kg
  const thermalEff = heatInWatts > 0 ? mechWatts / heatInWatts : 0;
  return { vJet, thrustN, mechWatts, thermalEff };
}
