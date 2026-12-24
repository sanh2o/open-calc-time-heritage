export const P_RAD_1AU = (2 * 1361) / 299792458;
export function sailThrustN(widthM, refl = 1.0) {
  return P_RAD_1AU * refl * Math.pow(Math.max(1, widthM), 2);
}
export function dvYearKms(widthM, craftKg = 1000) {
  const accel = sailThrustN(widthM) / Math.max(1, craftKg);
  return (accel * 365.25 * 86400) / 1000;
}
