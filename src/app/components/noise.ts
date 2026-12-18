import { makeNoise2D } from "open-simplex-noise";

/**
 * Create a deterministic OpenSimplex 2D noise function using a seed.
 * Returns values in roughly -1..1 (we remap to 0..1).
 */
export function createOpenSimplex2D(seed: number) {
  const noise2D = makeNoise2D(seed);
  return noise2D;
}

/**
 * Sample OpenSimplex noise and remap to 0..1
 */
export function sampleOpenSimplex01(noise2D: ReturnType<typeof makeNoise2D>, x: number, y: number) {
  const v = noise2D(x, y);       // -1..1
  return (v + 1) * 0.5;          // 0..1
}

/**
 * Supersmooth sampling:
 * Average multiple nearby samples around the point.
 * This simulates a blur on the noise field without building an image.
 */
export function sampleSupersmoothOpenSimplex01(
  noise2D: ReturnType<typeof makeNoise2D>,
  x: number,
  y: number,
  smoothness: number
) {
  // smoothness is 0..1
  const s = Math.max(0, Math.min(1, smoothness));

  // number of samples increases as smoothness increases
  const samples = Math.round(1 + s * 8); // 1..9
  const radius = s * 1.25;                // neighborhood in noise-space

  let sum = 0;
  let count = 0;

  // simple square kernel
  for (let j = -samples; j <= samples; j++) {
    for (let i = -samples; i <= samples; i++) {
      const dx = (i / samples) * radius;
      const dy = (j / samples) * radius;
      sum += sampleOpenSimplex01(noise2D, x + dx, y + dy);
      count++;
    }
  }

  return sum / count;
}

export function sampleFBMSupersmooth01(
  noise2D: ReturnType<typeof makeNoise2D>,
  x: number,
  y: number,
  smoothness: number,
  octaves: number,
  lacunarity = 2.0,
  gain = 0.5,
) {
  const o = Math.max(1, Math.min(8, Math.round(octaves)));

  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  let ampSum = 0;

  for (let i = 0; i < o; i++) {
    const v = sampleSupersmoothOpenSimplex01(
      noise2D,
      x * freq,
      y * freq,
      smoothness,
    );

    sum += v * amp;
    ampSum += amp;

    freq *= lacunarity;
    amp *= gain;
  }

  return sum / ampSum; // ~0..1
}

export function domainWarp(
  noise2D: ReturnType<typeof makeNoise2D>,
  x: number,
  y: number,
  warpAmount: number,
  warpScale: number,
  smoothness: number
) {
  const wa = Math.max(0, warpAmount);
  if (wa === 0) return { x, y };

  const ws = Math.max(0.0001, warpScale);

  // Use two noise samples to push x/y
  const dx = sampleSupersmoothOpenSimplex01(noise2D, x * warpScale + 100, y * warpScale + 100, smoothness) - 0.5;
  const dy = sampleSupersmoothOpenSimplex01(noise2D, x * warpScale - 100, y * warpScale - 100, smoothness) - 0.5;

  return {
    x: x + dx * wa,
    y: y + dy * wa,
  };
}