// A designed kinematic wave, not measured traffic. s is a free-flow
// coordinate; the monotone map ensures vehicles never reverse or reorder.
export const carLength = 38;
export const count = 32;
export const waveCenter = (seconds) => 750 - 25 * seconds;
export function densitySample(s, seconds) {
  const logistic = 1 / (1 + Math.exp(-(s + 25 * seconds - 900) / 160));
  const x = s - 300 * logistic;
  // Conservation of vehicles: density is inversely proportional to dx/ds.
  const relativeDensity = 1 / (1 - (300 / 160) * logistic * (1 - logistic));
  return {x, relativeDensity};
}
export function carX(i, seconds) {
  const s = -500 + i * 85 + 70 * seconds;
  return densitySample(s, seconds).x;
}
