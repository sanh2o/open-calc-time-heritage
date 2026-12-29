export function compute({ cords, digits, colors, hasSpinBits }) {
  const N = Math.max(1, Math.round(Number(cords)));
  const D = Math.max(1, Math.min(6, Math.round(Number(digits))));
  const C = Math.max(1, Math.round(Number(colors)));
  const spinBits = Number(hasSpinBits) >= 0.5 ? 2 : 0; // S/Z ply + recto/verso knot
  const numBitsPerCord = D * Math.log2(10);
  const colorBitsPerCord = Math.log2(C);
  const bitsPerCord = numBitsPerCord + colorBitsPerCord + spinBits;
  const totalBits = N * bitsPerCord;
  const totalBytes = totalBits / 8;
  return { bitsPerCord, totalBits, totalBytes, kb: totalBytes / 1024 };
}
