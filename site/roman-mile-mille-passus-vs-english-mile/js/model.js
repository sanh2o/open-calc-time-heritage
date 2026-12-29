export function compute({ distKm }) {
  const km = Math.max(0.5, Number(distKm));
  const romanMiles = (km * 1000) / 1480;
  const englishMiles = (km * 1000) / 1609.344;
  const atticStadia = (km * 1000) / 185;
  const chineseLi = (km * 1000) / 500; // standardized modern li = 500 m
  const legionDays = km / 29.6; // Vegetius 20 Roman miles/day regular march
  return { romanMiles, englishMiles, atticStadia, chineseLi, legionDays };
}
