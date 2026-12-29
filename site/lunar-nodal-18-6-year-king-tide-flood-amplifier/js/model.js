export function compute({ meanTideCm, slrMmYr, yearsAhead, freeboardCm }) {
  const amp = Math.max(20, Number(meanTideCm)); // cm mean M2+S2 high tide above MSL
  const slr = Math.max(0, Number(slrMmYr)); // mm/yr local relative SLR
  const yr = Math.max(0, Number(yearsAhead)); // years after 2025 M2 trough
  const fb = Math.max(5, Number(freeboardCm)); // cm 2025 mean-tide freeboard
  // 18.61-yr lunar nodal M2 modulation: -3.7% at yr=0 (2025), +3.7% at yr=9.305 (2034)
  const phase = (2 * Math.PI * yr) / 18.61 - Math.PI / 2;
  const nodalShiftCm = amp * 0.037 * Math.sin(phase);
  const slrCm = (slr * yr) / 10;
  const netShiftCm = slrCm + nodalShiftCm;
  const effMarginCm = fb - netShiftCm;
  // Gumbel/exponential extreme-tail exceedance scale ~12 cm
  const floodDaysYr = Math.min(365, 55 * Math.exp(-effMarginCm / 12));
  const noNodalDaysYr = Math.min(365, 55 * Math.exp(-(fb - slrCm) / 12));
  const nodalMult = floodDaysYr / Math.max(0.01, noNodalDaysYr);
  return { nodalShiftCm, slrCm, floodDaysYr, nodalMult };
}
