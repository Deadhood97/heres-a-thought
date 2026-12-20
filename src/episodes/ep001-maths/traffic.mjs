// An illustrative kinematic compression, not measured traffic data.
// A travelling monotone map keeps every vehicle moving and ordered.
export const carLength = 26;
export const count = 50;
export function carX(i, seconds) {
  const s = -280 + i * 38 + 45 * seconds;
  return s - 110 / (1 + Math.exp(-(s + 20 * seconds - 610) / 110));
}
