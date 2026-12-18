function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

/**
 * Sigmoid remap.
 * - midpoint: 0..1 (where the curve centers)
 * - steepness: typical range 1..20
 *
 * Output is 0..1.
 */
export function sigmoid01(x: number, midpoint: number, steepness: number) {
  const m = clamp01(midpoint);
  const k = Math.max(0.0001, steepness);

  // Shift so midpoint is centered
  const t = (x - m) * k;

  // logistic
  const y = 1 / (1 + Math.exp(-t));

  return clamp01(y);
}

/**
 * A "contrast" sigmoid that keeps endpoints stable:
 * - we apply sigmoid then normalize so 0 maps close to 0 and 1 close to 1.
 */
export function sigmoidContrast01(
  x: number,
  midpoint: number,
  steepness: number
) {
  const y = sigmoid01(x, midpoint, steepness);

  // Normalize endpoints to reduce clipping and keep extremes stable.
  const y0 = sigmoid01(0, midpoint, steepness);
  const y1 = sigmoid01(1, midpoint, steepness);

  if (Math.abs(y1 - y0) < 1e-6) return clamp01(x);

  return clamp01((y - y0) / (y1 - y0));
}