export function barayLife(d, drawMm3Yr, evapMYr) {
  const evapMm3Yr = d.area_km2 * evapMYr;
  const totalOutMm3Yr = drawMm3Yr + evapMm3Yr;
  const monthsOfBuffer = (d.volume_mm3 / Math.max(1, totalOutMm3Yr)) * 12;
  const evapSharePct = (evapMm3Yr / Math.max(1, totalOutMm3Yr)) * 100;
  return { drawMm3Yr, evapMYr, evapMm3Yr, totalOutMm3Yr, monthsOfBuffer, evapSharePct };
}
