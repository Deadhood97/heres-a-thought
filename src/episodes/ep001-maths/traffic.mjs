// Stylized kinematic wave, not measured traffic. The derivative of this
// monotone mapping is positive: vehicles never reverse or change order.
export const carLength = 38;
export const count = 32;
export const waveCenter = (seconds) => 750 - 25 * seconds;
export function carX(i, seconds) {
  const s = -500 + i * 85 + 70 * seconds;
  return s - 300 / (1 + Math.exp(-(s + 25 * seconds - 900) / 160));
}
