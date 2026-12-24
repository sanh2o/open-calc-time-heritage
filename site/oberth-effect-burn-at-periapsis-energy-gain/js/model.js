export function oberthMJkg(vKms, dvKms = 1.0) {
  return vKms * dvKms + 0.5 * dvKms * dvKms;
}
export function oberthMultiplier(vKms, dvKms = 1.0) {
  return oberthMJkg(vKms, dvKms) / Math.max(1e-9, 0.5 * dvKms * dvKms);
}
