export function scrollsToGB(scrolls, kbPerScroll = 100) {
  return (Math.max(0, scrolls) * Math.max(1, kbPerScroll)) / 1e6;
}
export function compressedGB(scrolls, kbPerScroll = 100, ratio = 4) {
  return scrollsToGB(scrolls, kbPerScroll) / Math.max(1, ratio);
}
