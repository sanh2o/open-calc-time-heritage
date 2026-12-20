export function rampVolume(d, gradePct, { topW = d.top_w_m } = {}) {
  const L = d.height_m / (gradePct / 100);
  // Integrate trapezoidal area(z) = (topW + z) * z along x = 0..L where z = (x/L)*H
  // Integral = L * (topW * H / 2 + H^2 / 3)
  const H = d.height_m;
  const volM3 = L * (topW * H * 0.5 + (H * H) / 3);
  const volMm3 = volM3 / 1e6;
  const ratioVsPyr = volMm3 / d.pyr_vol_mm3;
  return { gradePct, lengthKm: L / 1000, volMm3, ratioVsPyr };
}
