export const G_CONST = 6.6743e-11, C_LIGHT = 299792458;
export function schwarzschildM(massKg) {
  return (2 * G_CONST * Math.max(0, massKg)) / (C_LIGHT * C_LIGHT);
}
