export function compute({ hillHeightM, dipErrArcmin, refractK }) {
  const hKm = Math.max(0.05, Number(hillHeightM) / 1000);
  const errRad = (Number(dipErrArcmin) / 60) * (Math.PI / 180);
  const k = Math.max(0, Math.min(0.40, Number(refractK))); // atmospheric refraction coeff
  const R0 = 6371.0; // true mean Earth radius km
  const trueDipRad = Math.acos(R0 / (R0 + hKm));
  const trueDipArcmin = (trueDipRad * 180 / Math.PI) * 60;
  // Standard refraction reduces apparent dip angle by factor sqrt(1 - k)
  const measDipRad = Math.max(0.0008, trueDipRad * Math.sqrt(1 - k) + errRad);
  const measDipArcmin = (measDipRad * 180 / Math.PI) * 60;
  // Al-Biruni exact trigonometric inversion: R = h * cos(theta) / (1 - cos(theta))
  const estRadiusKm = (hKm * Math.cos(measDipRad)) / (1 - Math.cos(measDipRad));
  const relErr = (estRadiusKm - R0) / R0;
  return { trueDipArcmin, measDipArcmin, estRadiusKm, relErr };
}
