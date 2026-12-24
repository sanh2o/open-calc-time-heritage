export function taktMinutes(blocks, years, hoursPerDay = 10, daysPerYear = 365) {
  const totMin = Math.max(1, years) * daysPerYear * Math.max(1, hoursPerDay) * 60;
  return totMin / Math.max(1, blocks);
}
export function blocksPerHour(blocks, years, hoursPerDay = 10) {
  return 60 / taktMinutes(blocks, years, hoursPerDay);
}
