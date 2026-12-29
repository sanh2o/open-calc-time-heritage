export function compute({ mirrors, distM, mirrorM, reflPct }) {
  const N = Math.max(1, Math.round(Number(mirrors)));
  const D = Math.max(5, Number(distM));
  const w = Math.max(0.2, Number(mirrorM));
  const refl = Math.max(0.1, Math.min(0.95, Number(reflPct) / 100));
  const dniKwM2 = 0.85; // sunny Mediterranean direct normal irradiance
  // Spot diameter grows by Sun angular width 0.0093 rad * distance
  const spotM = w + 0.0093 * D;
  const mirrorArea = w * w;
  const spotArea = Math.PI * Math.pow(spotM / 2, 2);
  const powerPerMirrorKw = dniKwM2 * mirrorArea * refl * 0.85; // 0.85 cosine/aiming factor
  const fluxKwM2 = (N * powerPerMirrorKw) / spotArea;
  const ignites = fluxKwM2 >= 15 ? 1 : 0; // ~15 kW/m2 piloted dry wood ignition
  return { spotM, fluxKwM2, sunsConc: fluxKwM2 / dniKwM2, ignites };
}
