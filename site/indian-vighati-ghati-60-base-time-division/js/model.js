export function compute({ siSeconds }) {
  const s = Math.max(0.1, Number(siSeconds));
  const prana = s / 4;
  const pala = s / 24;
  const ghati = s / 1440;
  const muhurta = s / 2880;
  const earthArcMin = (s / 86400) * 21600; // exact 1:1 with Prana!
  return { prana, pala, ghati, muhurta, earthArcMin };
}
