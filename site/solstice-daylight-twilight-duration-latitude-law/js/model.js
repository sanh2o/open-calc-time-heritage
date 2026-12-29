export function compute({ latDeg, declDeg, twiDipDeg }) {
  const phi = (Math.max(-85, Math.min(85, Number(latDeg))) * Math.PI) / 180;
  const dec = (Math.max(-23.44, Math.min(23.44, Number(declDeg))) * Math.PI) / 180;
  const dip = (Math.max(1, Math.min(18, Number(twiDipDeg))) * Math.PI) / 180;
  const sunAlt = (-0.833 * Math.PI) / 180; // upper limb + atmospheric refraction
  const dayHrFor = (dRad, hRad) => {
    const cosH = (Math.sin(hRad) - Math.sin(phi) * Math.sin(dRad)) / (Math.cos(phi) * Math.cos(dRad));
    if (cosH <= -1) return 24.0;
    if (cosH >= 1) return 0.0;
    return (2 / 15) * ((Math.acos(cosH) * 180) / Math.PI);
  };
  const daylightHr = dayHrFor(dec, sunAlt);
  const withTwiHr = dayHrFor(dec, -dip);
  const oneTwilightMin = Math.max(0, ((withTwiHr - daylightHr) / 2) * 60);
  const maxDecl = (23.44 * Math.PI) / 180;
  const summerHr = dayHrFor(maxDecl, sunAlt);
  const winterHr = dayHrFor(-maxDecl, sunAlt);
  const annualSwingHr = Math.abs(summerHr - winterHr);
  return { daylightHr, oneTwilightMin, annualSwingHr, summerHr };
}
