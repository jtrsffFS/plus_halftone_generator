import React, { useEffect, useMemo, useRef, useState } from "react";
import { generatePlusGridSVG } from "../plusGridSVG";

type PlusGridPreviewProps = {
  width: number;
  height: number;

  mode?: "noise" | "image";
  image?: HTMLImageElement | null;

  contrast: number;
  brightness: number;
  regenerateKey: number;

  seed: number;
  previousSeed: number;
  transitionProgress: number;

  noiseScale: number;
  smoothness: number;
  octaves: number;
  warpAmount: number;
  warpScale: number;

  sigmoidMidpoint: number;
  sigmoidSteepness: number;

  unitSize: number;
  sizeRatio: number;
  maxWeightRatio: number;
  minWidth: number;
  gridDensity: number;

  highContrast: boolean;
  invertMode: boolean;

  weightMin: number;
  weightMax: number;

  halftoneColor: string;
  backgroundColor: string;

  // ✅ NEW: hard layer support (sum-to-10 expected)
  layers?: {
    rowHeights: number[];
    seeds?: number[];
    previousSeeds?: number[];
    transitionProgresses?: number[];
  };

  // Performance optimization
  isInteracting?: boolean;
  
  // Weight transition for highContrast/invertMode toggles
  weightTransitionProgress?: number;
  previousHighContrast?: boolean;
  previousInvertMode?: boolean;
};

// Memoize component to avoid unnecessary re-renders
const PlusGridPreview = React.memo(function PlusGridPreview({
  width,
  height,
  mode = "noise",
  image = null,

  contrast,
  brightness,
  regenerateKey,

  seed,
  previousSeed,
  transitionProgress,

  noiseScale,
  smoothness,
  octaves,
  warpAmount,
  warpScale,

  sigmoidMidpoint,
  sigmoidSteepness,

  unitSize,
  sizeRatio,
  maxWeightRatio,
  minWidth,
  gridDensity,

  highContrast,
  invertMode,

  weightMin,
  weightMax,

  halftoneColor,
  backgroundColor,

  layers,
  isInteracting,
  weightTransitionProgress,
  previousHighContrast,
  previousInvertMode,
}: PlusGridPreviewProps) {
  // ==============================
  // IMAGE GRAYSCALE CACHE (image mode)
  // ==============================
  const grayRef = useRef<Float32Array | null>(null);
  const grayWRef = useRef<number>(0);
  const grayHRef = useRef<number>(0);

  const [isImageReady, setIsImageReady] = useState(false);

  useEffect(() => {
    if (mode !== "image") {
      grayRef.current = null;
      grayWRef.current = 0;
      grayHRef.current = 0;
      setIsImageReady(false);
      return;
    }

    if (!image || width <= 0 || height <= 0) {
      grayRef.current = null;
      grayWRef.current = 0;
      grayHRef.current = 0;
      setIsImageReady(false);
      return;
    }

    // keep old SVG visible until this finishes
    setIsImageReady(false);

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      grayRef.current = null;
      grayWRef.current = 0;
      grayHRef.current = 0;
      setIsImageReady(false);
      return;
    }

    ctx.drawImage(image, 0, 0, width, height);
    const rgba = ctx.getImageData(0, 0, width, height).data;

    const gray = new Float32Array(width * height);
    let gi = 0;

    for (let i = 0; i < rgba.length; i += 4) {
      const r = rgba[i];
      const g = rgba[i + 1];
      const b = rgba[i + 2];
      gray[gi++] = 0.299 * r + 0.587 * g + 0.114 * b;
    }

    grayRef.current = gray;
    grayWRef.current = width;
    grayHRef.current = height;

    setIsImageReady(true);
  }, [mode, image, width, height]);

  // ==============================
  // STABLE SVG SWAP (no flash)
  // ==============================
  const lastGoodSvgRef = useRef<string>("");

  const nextSvgString = useMemo(() => {
    // If in image mode and not ready yet, do NOT generate the fallback SVG.
    // Keep the previous frame to avoid flashing.
    if (mode === "image" && image && !isImageReady) {
      return null;
    }

    let sampleBrightness: ((x: number, y: number) => number) | undefined;

    if (mode === "image") {
      sampleBrightness = (x: number, y: number) => {
        const gray = grayRef.current;
        const w = grayWRef.current;
        const h = grayHRef.current;

        if (!gray || w === 0 || h === 0) return 255;

        const ix = Math.max(0, Math.min(w - 1, x | 0));
        const iy = Math.max(0, Math.min(h - 1, y | 0));

        return gray[iy * w + ix];
      };
    }

    return generatePlusGridSVG({
      width,
      height,

      // tone curve
      contrast,
      brightness,
      sigmoidMidpoint,
      sigmoidSteepness,

      // noise / transitions
      seed,
      previousSeed,
      transitionProgress,
      noiseScale,
      smoothness,
      octaves,
      warpAmount,
      warpScale,

      // grid
      unitSize,
      sizeRatio,
      maxWeightRatio,
      minWidth,
      gridDensity,
      highContrast,
      invertMode,
      weightMin,
      weightMax,

      // image mode
      sampleBrightness,

      // color
      halftoneColor,
      backgroundColor,

      // ✅ hard layers (only affects noise mode; generator ignores if undefined)
      layers,

      // ✅ Performance: interaction state for adaptive quality
      isInteracting,
      
      // Weight transition for highContrast/invertMode toggles
      weightTransitionProgress,
      previousHighContrast,
      previousInvertMode,
    });
  }, [
    width,
    height,
    mode,
    image,
    isImageReady,

    contrast,
    brightness,
    regenerateKey,

    seed,
    previousSeed,
    transitionProgress,
    noiseScale,
    smoothness,
    octaves,
    warpAmount,
    warpScale,

    sigmoidMidpoint,
    sigmoidSteepness,

    unitSize,
    sizeRatio,
    maxWeightRatio,
    minWidth,
    gridDensity,

    highContrast,
    invertMode,
    weightMin,
    weightMax,

    halftoneColor,
    backgroundColor,
    layers,
    isInteracting,
    weightTransitionProgress,
    previousHighContrast,
    previousInvertMode,
  ]);

  // commit swap only when we have a real new SVG string
  if (typeof nextSvgString === "string") {
    lastGoodSvgRef.current = nextSvgString;
  }

  const svgStringToRender = lastGoodSvgRef.current;

  return (
    <div
      className="flex items-center justify-center p-[24px] w-full h-full"
      style={{ backgroundColor }}
    >
      <div className="rounded overflow-hidden" style={{ width, height }}>
        <div
          className="w-full h-full"
          dangerouslySetInnerHTML={{ __html: svgStringToRender }}
        />
      </div>
    </div>
  );
});

export default PlusGridPreview;