// src/app/components/plusGridSVG.ts

import { plusPolygonPath } from "./plusGlyphs";

import {
  createOpenSimplex2D,
  sampleFBMSupersmooth01,
  domainWarp,
} from "./noise";

import { UNIT_BASELINE_WIDTH } from "./constants";
import { sigmoidContrast01 } from "./sigmoid";

function clamp01(x: number) {
  return Math.max(0, Math.min(1, x));
}

function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
) {
  const t = (value - inMin) / (inMax - inMin);
  return outMin + t * (outMax - outMin);
}

export type BrightnessSampler = (x: number, y: number) => number; // 0..255

// ==============================
// LAYERING TYPES
// ==============================
export type PlusGridLayers = {
  /**
   * Row heights for each gradient/noise layer in "row units"
   * where the total is expected to be 10.
   * Example: [4, 3, 3] => 3 layers, sums to 10.
   */
  rowHeights: number[];

  /**
   * Layer orientation: "horizontal" for horizontal rows (default), "vertical" for vertical columns
   */
  orientation?: "horizontal" | "vertical";

  /**
   * Previous layer orientation for smooth transitions
   */
  previousOrientation?: "horizontal" | "vertical";

  /**
   * Orientation transition progress (0..1)
   */
  orientationTransitionProgress?: number;

  /**
   * Soft transition between layers in normalized height units (0..1).
   * Example: 0.02 => 2% of height as blend zone near boundaries.
   */
  feather?: number;

  /**
   * Per-layer seeds array. If provided, each layer uses its own seed.
   * Example: [123, 456, 789]
   */
  seeds?: number[];

  /**
   * Per-layer previous seeds for transitions. Works with transitionProgresses.
   * Example: [111, 444, 777]
   */
  previousSeeds?: number[];

  /**
   * Per-layer transition progress (0..1). Used with previousSeeds.
   * Example: [0.5, 1, 0.3] means layer 0 is 50% transitioned, layer 1 is done, layer 2 is 30%
   */
  transitionProgresses?: number[];

  /**
   * Per-layer seed offsets (added to seed / previousSeed).
   * If omitted, defaults to [0, 1000, 2000, ...]
   * NOTE: Ignored if `seeds` is provided.
   */
  seedOffsets?: number[];

  /**
   * Per-layer multipliers for noiseScale (in baseline space).
   * If omitted, defaults to all 1.
   */
  noiseScaleMults?: number[];

  /**
   * Per-layer multipliers for warpAmount.
   * If omitted, defaults to all 1.
   */
  warpAmountMults?: number[];

  /**
   * Per-layer multipliers for warpScale.
   * If omitted, defaults to all 1.
   */
  warpScaleMults?: number[];
};

export type PlusGridSettings = {
  width: number;
  height: number;

  // grid + glyph model
  unitSize: number;
  sizeRatio: number;
  maxWeightRatio: number;
  minWidth: number;
  gridDensity: number;
  highContrast: boolean;
  invertMode: boolean;
  weightMin: number;
  weightMax: number;

  // image mode
  sampleBrightness?: BrightnessSampler;

  // noise controls
  seed: number;
  previousSeed?: number;
  transitionProgress?: number; // 0..1
  noiseScale: number;
  smoothness: number;
  octaves: number;
  warpAmount: number;
  warpScale: number;

  // shaping controls
  contrast: number;
  brightness: number;
  sigmoidMidpoint: number;
  sigmoidSteepness: number;

  // color
  halftoneColor?: string;
  backgroundColor?: string;

  // NEW: optional layering (noise mode only)
  layers?: PlusGridLayers;

  // Performance: adaptive quality during interaction
  isInteracting?: boolean;
  
  // Weight transition for highContrast/invertMode toggles
  weightTransitionProgress?: number;
  previousHighContrast?: boolean;
  previousInvertMode?: boolean;
};

function applyToneCurve01(
  tRaw: number,
  brightness: number,
  contrast: number,
  sigmoidMidpoint: number,
  sigmoidSteepness: number,
) {
  const t1 = clamp01(tRaw + brightness / 100);

  // steepness * contrast = final contrast strength
  return sigmoidContrast01(
    t1,
    sigmoidMidpoint,
    sigmoidSteepness * contrast,
  );
}

// ==============================
// LAYER WEIGHTS (VERTICAL/HORIZONTAL BANDS)
// ==============================
function computeLayerWeights(
  positionNorm: number,
  rowHeights: number[],
  feather: number,
) {
  const n = rowHeights.length;
  if (n === 1) return [1];

  const totalRows = rowHeights.reduce((a, b) => a + b, 0);
  if (totalRows <= 0) return [1];

  // Convert rowHeights into normalized [start, end] boundaries
  const bounds: Array<{ a: number; b: number }> = [];
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const h = Math.max(0, rowHeights[i]);
    const a = acc / totalRows;
    const b = (acc + h) / totalRows;
    bounds.push({ a, b });
    acc += h;
  }

  const w = new Array(n).fill(0);

  // Hard banding
  if (feather <= 0) {
    for (let i = 0; i < n; i++) {
      if (positionNorm >= bounds[i].a && positionNorm <= bounds[i].b) {
        w[i] = 1;
        return w;
      }
    }
    // edge case: positionNorm slightly out of range
    w[n - 1] = 1;
    return w;
  }

  // Feathered blending:
  // each band is 1 inside, then fades to 0 in feather zones
  for (let i = 0; i < n; i++) {
    const { a, b } = bounds[i];

    // extend band by feather on each side
    const a0 = a - feather;
    const a1 = a + feather;
    const b0 = b - feather;
    const b1 = b + feather;

    let wi = 0;

    if (positionNorm >= a1 && positionNorm <= b0) {
      // fully inside
      wi = 1;
    } else if (positionNorm >= a0 && positionNorm < a1) {
      // fade in
      wi = clamp01((positionNorm - a0) / (a1 - a0));
    } else if (positionNorm > b0 && positionNorm <= b1) {
      // fade out
      wi = clamp01((b1 - positionNorm) / (b1 - b0));
    } else {
      wi = 0;
    }

    w[i] = wi;
  }

  // Normalize weights so they sum to 1 (avoid dimming)
  let sum = 0;
  for (let i = 0; i < n; i++) sum += w[i];

  if (sum <= 0.000001) {
    // fallback to nearest band
    let best = 0;
    let bestDist = Infinity;
    for (let i = 0; i < n; i++) {
      const mid = (bounds[i].a + bounds[i].b) * 0.5;
      const d = Math.abs(positionNorm - mid);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    const out = new Array(n).fill(0);
    out[best] = 1;
    return out;
  }

  for (let i = 0; i < n; i++) w[i] /= sum;
  return w;
}

// ==============================
// ROW HEIGHT SAFETY (SUM TO 10)
// ==============================
function normalizeRowHeightsTo10(rowHeights: number[]) {
  const rh = (rowHeights ?? []).slice().map((v) => Math.max(0, v));
  if (rh.length === 0) return [10];

  let sum = rh.reduce((a, b) => a + b, 0);
  if (sum <= 0) return [10];

  if (sum === 10) return rh;

  // normalize to 10, round, then fix rounding drift
  const scaled = rh.map((v) => (v / sum) * 10);
  const rounded = scaled.map((v) => Math.max(0, Math.round(v)));

  let rsum = rounded.reduce((a, b) => a + b, 0);
  if (rsum === 0) return [10];

  while (rsum < 10) {
    let bestIdx = 0;
    let bestFrac = -Infinity;
    for (let i = 0; i < scaled.length; i++) {
      const frac = scaled[i] - Math.floor(scaled[i]);
      if (frac > bestFrac) {
        bestFrac = frac;
        bestIdx = i;
      }
    }
    rounded[bestIdx] += 1;
    rsum += 1;
  }

  while (rsum > 10) {
    let bestIdx = -1;
    let bestVal = -Infinity;
    for (let i = 0; i < rounded.length; i++) {
      if (rounded[i] > 0 && rounded[i] > bestVal) {
        bestVal = rounded[i];
        bestIdx = i;
      }
    }
    if (bestIdx === -1) break;
    rounded[bestIdx] -= 1;
    rsum -= 1;
  }

  if (rounded.reduce((a, b) => a + b, 0) !== 10) return [10];
  return rounded;
}

// ==============================
// GENERATOR
// ==============================
export function generatePlusGridSVG(settings: PlusGridSettings) {
  const {
    width,
    height,

    // shaping
    contrast,
    brightness,
    sigmoidMidpoint,
    sigmoidSteepness,

    // noise
    seed,
    previousSeed,
    transitionProgress,
    noiseScale,
    smoothness,
    octaves,
    warpAmount,
    warpScale,

    // grid/glyph
    unitSize,
    sizeRatio,
    weightMin,
    weightMax,
    maxWeightRatio,
    minWidth,
    gridDensity,
    highContrast,
    invertMode,

    // image mode
    sampleBrightness,

    // color
    halftoneColor,
    backgroundColor,

    // layering (noise only)
    layers,

    // Performance: adaptive quality during interaction
    isInteracting,
    
    // Weight transition for highContrast/invertMode toggles
    weightTransitionProgress,
    previousHighContrast,
    previousInvertMode,
  } = settings;

  // ==============================
  // BASELINE NORMALIZATION
  // ==============================
  const BASELINE_WIDTH = UNIT_BASELINE_WIDTH;
  const scale = width / BASELINE_WIDTH;

  // Scaled cell size
  const cell = Math.max(2, unitSize * scale);

  // noiseScale authored in baseline space -> divide by scale
  const noiseScaleScaledBase = noiseScale / scale;

  // (kept for semantic parity; not directly used below but could be later)
  const _size = Math.max(1, cell * clamp01(sizeRatio));
  const _minStroke = Math.max(0.25, cell * Math.max(0, weightMin));
  const _maxStroke = cell * Math.max(0.01, maxWeightRatio);

  // ==============================
  // LAYER DEFAULTS / SANITY
  // ==============================
  const useLayers = !!layers && !sampleBrightness;

  const rowHeights = useLayers
    ? normalizeRowHeightsTo10(layers!.rowHeights)
    : [10];

  const layerCount = rowHeights.length;

  // ==============================
  // GLOBAL NOISE GENERATORS
  // ==============================
  // For non-layered noise, we keep the existing fast/global noise generators.
  const noise2D = sampleBrightness ? null : createOpenSimplex2D(seed);

  const noise2DPrev =
    sampleBrightness ||
    transitionProgress === undefined ||
    transitionProgress >= 1 ||
    previousSeed === undefined
      ? null
      : createOpenSimplex2D(previousSeed);

  // ==============================
  // LAYER SETUP (continued)
  // ==============================
  const feather = useLayers ? Math.max(0, layers!.feather ?? 0) : 0;

  // If layers.seeds is provided, use it; otherwise fall back to seedOffsets
  const layerSeeds = useLayers && layers!.seeds?.length
    ? layers!.seeds.slice(0, layerCount)
    : null;

  const seedOffsets =
    useLayers && !layerSeeds && layers!.seedOffsets?.length
      ? layers!.seedOffsets
      : new Array(layerCount).fill(0).map((_, i) => i * 1000);

  const noiseScaleMults =
    useLayers && layers!.noiseScaleMults?.length
      ? layers!.noiseScaleMults
      : new Array(layerCount).fill(1);

  const warpAmountMults =
    useLayers && layers!.warpAmountMults?.length
      ? layers!.warpAmountMults
      : new Array(layerCount).fill(1);

  const warpScaleMults =
    useLayers && layers!.warpScaleMults?.length
      ? layers!.warpScaleMults
      : new Array(layerCount).fill(1);

  // ==============================
  // PRE-CREATE NOISE GENERATORS FOR ACTIVE LAYERS ONLY
  // ==============================
  // ✅ Performance optimization: Only create noise generators for layers with rowHeights > 0
  // This ensures we don't store full gradients for inactive layers
  const layerNoiseGenerators: Array<ReturnType<typeof createOpenSimplex2D> | null> = [];
  const layerNoiseGeneratorsPrev: Array<ReturnType<typeof createOpenSimplex2D> | null> = [];
  
  if (useLayers) {
    for (let li = 0; li < layerCount; li++) {
      // Only create noise generator if this layer has non-zero height
      if (rowHeights[li] > 0) {
        // Current seed
        const currentSeed = layerSeeds?.[li] ?? (seed + (seedOffsets[li] ?? 0));
        layerNoiseGenerators[li] = createOpenSimplex2D(currentSeed);
        
        // Previous seed (for transitions)
        const layerPreviousSeeds = layers!.previousSeeds;
        const layerTransitionProgresses = layers!.transitionProgresses;
        const layerPreviousSeed = layerPreviousSeeds?.[li];
        const layerTransitionProgress = layerTransitionProgresses?.[li] ?? 1;
        
        if (layerPreviousSeed !== undefined && layerTransitionProgress < 1) {
          layerNoiseGeneratorsPrev[li] = createOpenSimplex2D(layerPreviousSeed);
        } else {
          layerNoiseGeneratorsPrev[li] = null;
        }
      } else {
        // Inactive layer - don't create noise generators
        layerNoiseGenerators[li] = null;
        layerNoiseGeneratorsPrev[li] = null;
      }
    }
  }

  // ==============================
  // PATH BATCHING (FAST)
  // ==============================
  const paths: string[] = [];

  for (let x = 0; x < width; x += cell) {
    for (let y = 0; y < height; y += cell) {
      const cx = x + cell * 0.5;
      const cy = y + cell * 0.5;

      let tRaw: number;

      // ------------------------------
      // IMAGE MODE
      // ------------------------------
      if (sampleBrightness) {
        const gray = sampleBrightness(cx, cy);
        tRaw = clamp01(gray / 255);
      } else {
        // ------------------------------
        // NOISE MODE
        // ------------------------------
        const xNorm = width > 0 ? cx / width : 0.5;
        const yNorm = height > 0 ? cy / height : 0.5;

        // --- A) NON-LAYERED (existing behavior) ---
        if (!useLayers) {
          const nx = cx * noiseScaleScaledBase;
          const ny = cy * noiseScaleScaledBase;

          const warped = domainWarp(
            noise2D!,
            nx,
            ny,
            warpAmount,
            warpScale,
            smoothness,
          );

          const tRawCurrent = sampleFBMSupersmooth01(
            noise2D!,
            warped.x,
            warped.y,
            smoothness,
            octaves,
          );

          // Transition blend
          if (
            noise2DPrev &&
            transitionProgress !== undefined &&
            transitionProgress < 1
          ) {
            const warpedPrev = domainWarp(
              noise2DPrev,
              nx,
              ny,
              warpAmount,
              warpScale,
              smoothness,
            );

            const tRawPrev = sampleFBMSupersmooth01(
              noise2DPrev,
              warpedPrev.x,
              warpedPrev.y,
              smoothness,
              octaves,
            );

            tRaw =
              tRawPrev +
              (tRawCurrent - tRawPrev) * transitionProgress;
          } else {
            tRaw = tRawCurrent;
          }
        } else {
          // --- B) LAYERED ---
          // Determine position based on orientation with transition blending
          const layerOrientation = layers!.orientation ?? "horizontal";
          const previousLayerOrientation = layers!.previousOrientation ?? layerOrientation;
          const orientationTransitionProgress = layers!.orientationTransitionProgress ?? 1;
          
          // If we're transitioning between orientations, blend both
          if (orientationTransitionProgress < 1 && previousLayerOrientation !== layerOrientation) {
            // Calculate weights for both orientations
            const prevPositionNorm = previousLayerOrientation === "vertical" ? xNorm : yNorm;
            const currentPositionNorm = layerOrientation === "vertical" ? xNorm : yNorm;
            
            const prevWeights = computeLayerWeights(prevPositionNorm, rowHeights, feather);
            const currentWeights = computeLayerWeights(currentPositionNorm, rowHeights, feather);
            
            // Blend the weights based on transition progress
            const weights = prevWeights.map((prevW, i) => {
              const currentW = currentWeights[i] ?? 0;
              return prevW + (currentW - prevW) * orientationTransitionProgress;
            });
            
            let blended = 0;

            for (let li = 0; li < layerCount; li++) {
              const wLayer = weights[li] ?? 0;
              if (wLayer <= 0) continue;

              // ✅ Use pre-created noise generators (skip if layer is inactive)
              const noiseLayer = layerNoiseGenerators[li];
              if (!noiseLayer) continue; // Skip inactive layers (rowHeight = 0)

              const nsMult = noiseScaleMults[li] ?? 1;
              const waMult = warpAmountMults[li] ?? 1;
              const wsMult = warpScaleMults[li] ?? 1;

              const ns = noiseScaleScaledBase * Math.max(0.000001, nsMult);
              const wa = warpAmount * waMult;
              const ws = warpScale * wsMult;

              const nx = cx * ns;
              const ny = cy * ns;

              const warped = domainWarp(
                noiseLayer,
                nx,
                ny,
                wa,
                ws,
                smoothness,
              );

              const tRawCurrent = sampleFBMSupersmooth01(
                noiseLayer,
                warped.x,
                warped.y,
                smoothness,
                octaves,
              );

              // Per-layer transition support (use pre-created generator)
              const noiseLayerPrev = layerNoiseGeneratorsPrev[li];
              
              if (noiseLayerPrev) {
                const layerTransitionProgresses = layers!.transitionProgresses;
                const layerTransitionProgress = layerTransitionProgresses?.[li] ?? 1;

                const warpedPrev = domainWarp(
                  noiseLayerPrev,
                  nx,
                  ny,
                  wa,
                  ws,
                  smoothness,
                );

                const tRawPrev = sampleFBMSupersmooth01(
                  noiseLayerPrev,
                  warpedPrev.x,
                  warpedPrev.y,
                  smoothness,
                  octaves,
                );

                const tLayer =
                  tRawPrev +
                  (tRawCurrent - tRawPrev) * layerTransitionProgress;

                blended += tLayer * wLayer;
              } else {
                blended += tRawCurrent * wLayer;
              }
            }

            tRaw = blended;
          } else {
            // No orientation transition - use current orientation only
            const positionNorm = layerOrientation === "vertical" ? xNorm : yNorm;
            
            // Blend multiple noise fields by band weights (horizontal or vertical)
            const weights = computeLayerWeights(positionNorm, rowHeights, feather);

            let blended = 0;

            for (let li = 0; li < layerCount; li++) {
              const wLayer = weights[li] ?? 0;
              if (wLayer <= 0) continue;

              // ✅ Use pre-created noise generators (skip if layer is inactive)
              const noiseLayer = layerNoiseGenerators[li];
              if (!noiseLayer) continue; // Skip inactive layers (rowHeight = 0)

              const nsMult = noiseScaleMults[li] ?? 1;
              const waMult = warpAmountMults[li] ?? 1;
              const wsMult = warpScaleMults[li] ?? 1;

              const ns = noiseScaleScaledBase * Math.max(0.000001, nsMult);
              const wa = warpAmount * waMult;
              const ws = warpScale * wsMult;

              const nx = cx * ns;
              const ny = cy * ns;

              const warped = domainWarp(
                noiseLayer,
                nx,
                ny,
                wa,
                ws,
                smoothness,
              );

              const tRawCurrent = sampleFBMSupersmooth01(
                noiseLayer,
                warped.x,
                warped.y,
                smoothness,
                octaves,
              );

              // Per-layer transition support (use pre-created generator)
              const noiseLayerPrev = layerNoiseGeneratorsPrev[li];
              
              if (noiseLayerPrev) {
                const layerTransitionProgresses = layers!.transitionProgresses;
                const layerTransitionProgress = layerTransitionProgresses?.[li] ?? 1;

                const warpedPrev = domainWarp(
                  noiseLayerPrev,
                  nx,
                  ny,
                  wa,
                  ws,
                  smoothness,
                );

                const tRawPrev = sampleFBMSupersmooth01(
                  noiseLayerPrev,
                  warpedPrev.x,
                  warpedPrev.y,
                  smoothness,
                  octaves,
                );

                const tLayer =
                  tRawPrev +
                  (tRawCurrent - tRawPrev) * layerTransitionProgress;

                blended += tLayer * wLayer;
              } else {
                blended += tRawCurrent * wLayer;
              }
            }

            tRaw = blended;
          }
        }
      }

      // ==============================
      // SHAPING (tone curve)
      // ==============================
      const t = applyToneCurve01(
        tRaw,
        brightness,
        contrast,
        sigmoidMidpoint,
        sigmoidSteepness,
      );

      const b = t * 255;

      // ==============================
      // FACTOR MAPPING (Processing-style)
      // ==============================
      let factor: number;

      if (!highContrast) {
        factor = !invertMode
          ? mapRange(b, 0, 255, weightMax, weightMin)
          : mapRange(b, 255, 0, weightMax, weightMin);
      } else {
        if (!invertMode) {
          if (b >= 171) factor = weightMin;
          else if (b >= 85) factor = weightMax / 3;
          else factor = weightMax;
        } else {
          if (b >= 171) factor = weightMax;
          else if (b >= 85) factor = weightMax / 3;
          else factor = weightMin;
        }
      }

      // ==============================
      // Weight transition for highContrast/invertMode toggles
      // ==============================
      if (weightTransitionProgress !== undefined && weightTransitionProgress < 1) {
        // Calculate what the factor would be with the PREVIOUS toggle states
        let factorPrevious: number;
        
        // For the toggle that didn't change, use current value
        // For the toggle that changed, use previous value
        const prevHighContrast = previousHighContrast;
        const prevInvertMode = previousInvertMode;
        
        if (!prevHighContrast) {
          factorPrevious = !prevInvertMode
            ? mapRange(b, 0, 255, weightMax, weightMin)
            : mapRange(b, 255, 0, weightMax, weightMin);
        } else {
          if (!prevInvertMode) {
            if (b >= 171) factorPrevious = weightMin;
            else if (b >= 85) factorPrevious = weightMax / 3;
            else factorPrevious = weightMax;
          } else {
            if (b >= 171) factorPrevious = weightMax;
            else if (b >= 85) factorPrevious = weightMax / 3;
            else factorPrevious = weightMin;
          }
        }
        
        // Blend from previous to current factor based on transition progress
        factor = factorPrevious + (factor - factorPrevious) * weightTransitionProgress;
      }

      // Normalize factor to ink 0..1 (darkness)
      const ink = clamp01((factor - weightMin) / (weightMax - weightMin));
      const inkWeight = clamp01(ink * maxWeightRatio);

      // Enforce minimum ink at light end (Processing semantics)
      const inkMin = clamp01(weightMin);
      const inkForPoly = Math.max(inkWeight, inkMin);

      // Convert ink -> Processing factor range (0.5..25)
      const factorPoly = mapRange(inkForPoly, 0, 1, 0.5, 25);

      // minWidth shrink at light end
      const mw = clamp01(minWidth);
      const floorScale = 0.15;
      const whiteScale = 1 - mw * (1 - floorScale);
      const scaleGlyph = whiteScale + (1 - whiteScale) * inkWeight;

      // footprint normalization to make shapes behave with density
      const footprintSize = cell / Math.max(1, gridDensity);

      const d = plusPolygonPath({
        x: cx,
        y: cy,
        unitSize: cell,
        factor: factorPoly,
        density: gridDensity,
        plusWidth: 9,
        scale: scaleGlyph,
        footprintSize,
      });

      paths.push(d);
    }
  }

  const dAll = paths.join(" ");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg"
     width="${width}"
     height="${height}"
     viewBox="0 0 ${width} ${height}">
  <rect width="${width}" height="${height}" fill="${backgroundColor || "white"}"/>
  <path d="${dAll}" fill="${halftoneColor || "black"}" />
</svg>`;
}