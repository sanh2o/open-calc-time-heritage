export function compute({ areaM2, flueC, floorC, slabCm }) {
  const A = Math.max(10, Number(areaM2));
  const dT = Math.max(2, Number(flueC) - Number(floorC));
  const L = Math.max(0.06, Number(slabCm) / 100);
  const kBrick = 1.10; // W/(m*K) Roman opus signinum / brick concrete
  const fluxWm2 = (kBrick * dT) / L;
  const totalKw = (fluxWm2 * A) / 1000;
  // Dry oak LHV ~4.2 kWh/kg; hypocaust furnace thermal capture ~45%
  const woodKgDay = (totalKw * 24) / (4.2 * 0.45);
  return { fluxWm2, totalKw, woodKgDay, woodTonsYr: (woodKgDay * 365) / 1000 };
}
