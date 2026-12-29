export function compute({ equivDoseGy, doseRateGyKyr, satDoseGy }) {
  const De = Math.max(0.1, Number(equivDoseGy)); // Gy measured equivalent paleodose
  const rate = Math.max(0.3, Number(doseRateGyKyr)); // Gy/kyr ambient soil + cosmic dose rate
  const D0 = Math.max(30, Number(satDoseGy)); // Gy characteristic quartz saturation dose (~85 Gy)
  const ageKyr = De / rate;
  const ageYears = ageKyr * 1000;
  // Saturating-exponential trap occupancy: I/I_max = 1 - exp(-De / D0)
  const satFrac = 1 - Math.exp(-De / D0);
  // Reliable dating ceiling at 90% trap saturation (De = ln(10) * D0 = 2.3026 * D0)
  const maxAgeKyr = (Math.LN10 * D0) / rate;
  return { ageKyr, ageYears, satFrac, maxAgeKyr };
}
