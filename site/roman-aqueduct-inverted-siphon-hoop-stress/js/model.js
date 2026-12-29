export function compute({ headM, diamMm, wallMm, yieldMpa }) {
  const H = Math.max(5, Number(headM)); // m vertical valley head
  const D = Math.max(50, Number(diamMm)) / 1000; // m internal diameter
  const t = Math.max(4, Number(wallMm)) / 1000; // m wall thickness
  const sigY = Math.max(5, Number(yieldMpa)); // MPa pipe material yield strength
  const pressBar = (1000 * 9.81 * H) / 1e5; // bar gauge
  const pressMpa = pressBar * 0.1; // MPa
  const r = D / 2;
  const hoopMpa = (pressMpa * r) / t; // Barlow thin-wall hoop stress
  const safetyFactor = sigY / hoopMpa;
  const metalAreaM2 = Math.PI * (Math.pow(r + t, 2) - r * r);
  const leadKgPerM = metalAreaM2 * 11340; // kg/m if cast lead (11.34 g/cm^3)
  return { pressBar, hoopMpa, safetyFactor, leadKgPerM };
}
