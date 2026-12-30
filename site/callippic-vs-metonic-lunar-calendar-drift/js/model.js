export function compute({ years = 76, calDays = 27759 } = {}) {
  const y = Math.max(19, Number.isFinite(Number(years)) ? Number(years) : 76);
  const d = Math.max(1000, Number.isFinite(Number(calDays)) ? Number(calDays) : 27759);
  const exactSolar = y * 365.24219;
  const errDays = d - exactSolar;
  const errPerCentury = (errDays / y) * 100;
  const dayLen = d / y;
  return { errDays, errPerCentury, absErr: Math.abs(errDays), dayLen };
}
