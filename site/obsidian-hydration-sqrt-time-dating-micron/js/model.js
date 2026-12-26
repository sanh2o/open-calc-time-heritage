export function rimThicknessUm(years, kUm2PerKyr = 10) {
  return Math.sqrt(Math.max(0, kUm2PerKyr) * Math.max(0, years / 1000));
}
export function obsidianAgeYears(um, kUm2PerKyr = 10) {
  return (Math.pow(Math.max(0, um), 2) / Math.max(1e-6, kUm2PerKyr)) * 1000;
}
