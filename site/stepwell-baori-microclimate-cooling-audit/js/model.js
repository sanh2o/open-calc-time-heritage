export function baoriTempC(depthM, surfC = 42, grad = 0.25, capDrop = 9) {
  return surfC - Math.min(capDrop, Math.max(0, depthM) * Math.max(0.05, grad));
}
export function baoriDropC(depthM, grad = 0.25, capDrop = 9) {
  return Math.min(capDrop, Math.max(0, depthM) * Math.max(0.05, grad));
}
