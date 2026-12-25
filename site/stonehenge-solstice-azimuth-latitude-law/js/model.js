export function sunriseAzimuthDeg(latDeg, declDeg = 23.44) {
  const lat = (latDeg * Math.PI) / 180;
  const dec = (declDeg * Math.PI) / 180;
  const cosA = Math.sin(dec) / Math.max(1e-6, Math.cos(lat));
  if (cosA >= 1) return 0; // midnight sun
  if (cosA <= -1) return 180; // polar night
  return (Math.acos(cosA) * 180) / Math.PI; // degrees clockwise from North
}
export function northOfEastDeg(latDeg, declDeg = 23.44) {
  return 90 - sunriseAzimuthDeg(latDeg, declDeg);
}
export function annualSunriseSwingDeg(latDeg, declDeg = 23.44) {
  return sunriseAzimuthDeg(latDeg, -declDeg) - sunriseAzimuthDeg(latDeg, declDeg);
}
