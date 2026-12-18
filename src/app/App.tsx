import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import ImageUpload from "../imports/ImageUpload-1";
import PlusGridPreview from "./components/ui/PlusGridPreview";
import { downloadSVG } from "./components/svgExport";
import { generatePlusGridSVG } from "./components/plusGridSVG";

import { EXPORT_WIDTH } from "./components/constants";

// Pure conversion functions (moved outside component for efficiency)
const getUnitSize = (slider: number) =>
  1 + ((slider - 1) / 99) * 99;
const getGridDensity = (slider: number) =>
  1 + ((slider - 1) / 99) * 1.5;
const getMaxWeightRatio = (slider: number) =>
  0.05 + ((slider - 1) / 99) * 1.95;
const getWeightMin = (slider: number) =>
  ((slider - 1) / 99) * 0.99;
const getSeed = (slider: number) =>
  Math.round(1 + ((slider - 1) / 99) * 998);
const getContrast = (slider: number) =>
  0.1 + ((slider - 1) / 99) * 2.7;
const getNoiseScale = (slider: number) =>
  0.0005 + ((slider - 1) / 99) * 0.0095;
const getMinWidth = (slider: number) => (slider - 1) / 99;

// Helper
const aspectToNumber = (aspect: string) => {
  const [w, h] = aspect.split(":").map(Number);
  return w / h;
};

const easeInOutCubic = (t: number): number => {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

export default function App() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);

  // sliders (1..100) - internal state for immediate UI feedback
  const [unitSizeSlider, setUnitSizeSlider] = useState(10);
  const [gridDensitySlider, setGridDensitySlider] = useState(10);
  const [maxWeightSlider, setMaxWeightSlider] = useState(51);
  const [weightMinSlider, setWeightMinSlider] = useState(2);
  const [seedSlider, setSeedSlider] = useState(1);
  const [contrastSlider, setContrastSlider] = useState(100);
  const [noiseScaleSlider, setNoiseScaleSlider] = useState(27);
  const [minWidthSlider, setMinWidthSlider] = useState(40);

  // debounced slider values for rendering (reduces re-renders)
  const [debouncedUnitSize, setDebouncedUnitSize] = useState(10);
  const [debouncedGridDensity, setDebouncedGridDensity] = useState(10);
  const [debouncedMaxWeight, setDebouncedMaxWeight] = useState(51);
  const [debouncedWeightMin, setDebouncedWeightMin] = useState(2);
  const [debouncedContrast, setDebouncedContrast] = useState(100);
  const [debouncedNoiseScale, setDebouncedNoiseScale] = useState(27);
  const [debouncedMinWidth, setDebouncedMinWidth] = useState(40);

  // Track if user is actively interacting with sliders (for adaptive quality)
  const [isInteracting, setIsInteracting] = useState(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to mark interaction and auto-clear after 150ms of no changes
  const markInteraction = useCallback(() => {
    setIsInteracting(true);
    
    if (interactionTimerRef.current) {
      clearTimeout(interactionTimerRef.current);
    }
    
    interactionTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 150);
  }, []);

  // Cleanup interaction timer on unmount
  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) {
        clearTimeout(interactionTimerRef.current);
      }
    };
  }, []);

  // non-slider params
  const [brightness] = useState(2);
  const [regenerateKey, setRegenerateKey] = useState(0);
  const [mode, setMode] = useState<"gradientMode" | "imageMode">("gradientMode");

  const [smoothness] = useState(0.5);
  const [octaves] = useState(1);
  const [warpAmount] = useState(0);
  const [warpScale] = useState(0.05);

  const [sigmoidMidpoint] = useState(0.48);
  const [sigmoidSteepness] = useState(14);

  const [sizeRatio] = useState(1);
  const [weightMax] = useState(1);

  const [highContrast, setHighContrast] = useState(false);
  const [invertMode, setInvertMode] = useState(false);

  // Weight transition state for smooth animation when toggling highContrast/invertMode
  const [weightTransitionProgress, setWeightTransitionProgress] = useState(1);
  const weightTransitionRef = useRef<number | null>(null);
  
  // Track previous toggle states for bidirectional animation
  const [previousHighContrast, setPreviousHighContrast] = useState(false);
  const [previousInvertMode, setPreviousInvertMode] = useState(false);

  // Wrapped setters that also trigger weight transition
  const setHighContrastWithTransition = useCallback((value: boolean) => {
    setPreviousHighContrast(highContrast);
    setPreviousInvertMode(invertMode); // Sync to current invert state
    setHighContrast(value);
    setWeightTransitionProgress(0);
  }, [highContrast, invertMode]);

  const setInvertModeWithTransition = useCallback((value: boolean) => {
    setPreviousInvertMode(invertMode);
    setPreviousHighContrast(highContrast); // Sync to current high contrast state
    setInvertMode(value);
    setWeightTransitionProgress(0);
  }, [invertMode, highContrast]);

  const [gradientAspect, setGradientAspect] = useState<
    "1:1" | "4:3" | "3:2" | "16:9" | "2:3" | "3:4" | "9:16"
  >("3:2");

  const [halftoneColor, setHalftoneColor] = useState("#ffffff");
  const [backgroundColor, setBackgroundColor] = useState("#000000");

  // ==============================
  // GRADIENT LAYERING (hard edges)
  // ==============================
  // row heights (must sum to 10; we enforce)
  const [g1Rows, setG1Rows] = useState(10);
  const [g2Rows, setG2Rows] = useState(0);
  const [g3Rows, setG3Rows] = useState(0);
  const [g4Rows, setG4Rows] = useState(0);
  const [g5Rows, setG5Rows] = useState(0);

  // Layer orientation (horizontal = rows, vertical = columns)
  const [layerOrientation, setLayerOrientation] = useState<"horizontal" | "vertical">("horizontal");

  // Orientation transition state for smooth animation when toggling orientation
  const [orientationTransitionProgress, setOrientationTransitionProgress] = useState(1);
  const orientationTransitionRef = useRef<number | null>(null);
  
  // Track previous orientation for bidirectional animation
  const [previousOrientation, setPreviousOrientation] = useState<"horizontal" | "vertical">("horizontal");

  // Wrapped setter that triggers orientation transition
  const setLayerOrientationWithTransition = useCallback((value: "horizontal" | "vertical") => {
    setPreviousOrientation(layerOrientation);
    setLayerOrientation(value);
    setOrientationTransitionProgress(0);
  }, [layerOrientation]);

  // per-layer seeds (1..100 sliders)
  const [layer1SeedSlider, setLayer1SeedSlider] = useState(1);
  const [layer2SeedSlider, setLayer2SeedSlider] = useState(2);
  const [layer3SeedSlider, setLayer3SeedSlider] = useState(3);
  const [layer4SeedSlider, setLayer4SeedSlider] = useState(4);
  const [layer5SeedSlider, setLayer5SeedSlider] = useState(5);

  // per-layer previous seeds for transitions
  const [layer1PreviousSeedSlider, setLayer1PreviousSeedSlider] = useState(1);
  const [layer2PreviousSeedSlider, setLayer2PreviousSeedSlider] = useState(2);
  const [layer3PreviousSeedSlider, setLayer3PreviousSeedSlider] = useState(3);
  const [layer4PreviousSeedSlider, setLayer4PreviousSeedSlider] = useState(4);
  const [layer5PreviousSeedSlider, setLayer5PreviousSeedSlider] = useState(5);

  // per-layer transition progress
  const [layer1TransitionProgress, setLayer1TransitionProgress] = useState(1);
  const [layer2TransitionProgress, setLayer2TransitionProgress] = useState(1);
  const [layer3TransitionProgress, setLayer3TransitionProgress] = useState(1);
  const [layer4TransitionProgress, setLayer4TransitionProgress] = useState(1);
  const [layer5TransitionProgress, setLayer5TransitionProgress] = useState(1);

  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Animation state (contrast + regenerate)
  const animationRef = useRef<number | null>(null);
  const regenerateAnimationRef = useRef<number | null>(null);
  
  // Per-layer animation refs
  const layer1AnimationRef = useRef<number | null>(null);
  const layer2AnimationRef = useRef<number | null>(null);
  const layer3AnimationRef = useRef<number | null>(null);
  const layer4AnimationRef = useRef<number | null>(null);
  const layer5AnimationRef = useRef<number | null>(null);

  const [transitionProgress, setTransitionProgress] = useState(1);
  const [previousSeed, setPreviousSeed] = useState(getSeed(seedSlider));

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ==============================
  // MEMOIZED derived values
  // ==============================
  const unitSize = useMemo(() => getUnitSize(debouncedUnitSize), [debouncedUnitSize]);
  const gridDensity = useMemo(() => getGridDensity(debouncedGridDensity), [debouncedGridDensity]);
  const maxWeightRatio = useMemo(() => getMaxWeightRatio(debouncedMaxWeight), [debouncedMaxWeight]);
  const weightMin = useMemo(() => getWeightMin(debouncedWeightMin), [debouncedWeightMin]);
  const seed = useMemo(() => getSeed(seedSlider), [seedSlider]);
  const contrast = useMemo(() => getContrast(debouncedContrast), [debouncedContrast]);
  const noiseScale = useMemo(() => getNoiseScale(debouncedNoiseScale), [debouncedNoiseScale]);
  const minWidth = useMemo(() => getMinWidth(debouncedMinWidth), [debouncedMinWidth]);

  // per-layer seeds
  const layer1Seed = useMemo(() => getSeed(layer1SeedSlider), [layer1SeedSlider]);
  const layer2Seed = useMemo(() => getSeed(layer2SeedSlider), [layer2SeedSlider]);
  const layer3Seed = useMemo(() => getSeed(layer3SeedSlider), [layer3SeedSlider]);
  const layer4Seed = useMemo(() => getSeed(layer4SeedSlider), [layer4SeedSlider]);
  const layer5Seed = useMemo(() => getSeed(layer5SeedSlider), [layer5SeedSlider]);

  const layerSeeds = useMemo(
    () => [layer1Seed, layer2Seed, layer3Seed, layer4Seed, layer5Seed],
    [layer1Seed, layer2Seed, layer3Seed, layer4Seed, layer5Seed]
  );

  // per-layer previous seeds (computed)
  const layer1PreviousSeed = useMemo(() => getSeed(layer1PreviousSeedSlider), [layer1PreviousSeedSlider]);
  const layer2PreviousSeed = useMemo(() => getSeed(layer2PreviousSeedSlider), [layer2PreviousSeedSlider]);
  const layer3PreviousSeed = useMemo(() => getSeed(layer3PreviousSeedSlider), [layer3PreviousSeedSlider]);
  const layer4PreviousSeed = useMemo(() => getSeed(layer4PreviousSeedSlider), [layer4PreviousSeedSlider]);
  const layer5PreviousSeed = useMemo(() => getSeed(layer5PreviousSeedSlider), [layer5PreviousSeedSlider]);

  const layerPreviousSeeds = useMemo(
    () => [layer1PreviousSeed, layer2PreviousSeed, layer3PreviousSeed, layer4PreviousSeed, layer5PreviousSeed],
    [layer1PreviousSeed, layer2PreviousSeed, layer3PreviousSeed, layer4PreviousSeed, layer5PreviousSeed]
  );

  const layerTransitionProgresses = useMemo(
    () => [layer1TransitionProgress, layer2TransitionProgress, layer3TransitionProgress, layer4TransitionProgress, layer5TransitionProgress],
    [layer1TransitionProgress, layer2TransitionProgress, layer3TransitionProgress, layer4TransitionProgress, layer5TransitionProgress]
  );

  // ==============================
  // LAYER ROW HEIGHTS (hard edges)
  // Automatically derive layer count from non-zero rows
  // ==============================
  const layerCount = useMemo(() => {
    const raw = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];
    // Find the highest index with a non-zero value
    for (let i = raw.length - 1; i >= 0; i--) {
      if (raw[i] > 0) {
        return i + 1;
      }
    }
    return 1; // At least 1 layer
  }, [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows]);

  const layerRowHeights = useMemo(() => {
    // start from raw state
    const raw = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];

    // truncate to layerCount
    const arr = raw.slice(0, layerCount);

    return arr;
  }, [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows, layerCount]);

  const layersForGenerator = useMemo(() => {
    if (mode !== "gradientMode") return undefined;
    
    // ✅ Only include layers with row values > 0 for efficiency
    // This prevents computing/storing unused gradient layers
    const allRowHeights = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];
    const allSeeds = [layer1Seed, layer2Seed, layer3Seed, layer4Seed, layer5Seed];
    const allPreviousSeeds = [layer1PreviousSeed, layer2PreviousSeed, layer3PreviousSeed, layer4PreviousSeed, layer5PreviousSeed];
    const allTransitionProgresses = [layer1TransitionProgress, layer2TransitionProgress, layer3TransitionProgress, layer4TransitionProgress, layer5TransitionProgress];
    
    // Filter to only active layers (row > 0)
    const activeRowHeights: number[] = [];
    const activeSeeds: number[] = [];
    const activePreviousSeeds: number[] = [];
    const activeTransitionProgresses: number[] = [];
    
    for (let i = 0; i < allRowHeights.length; i++) {
      if (allRowHeights[i] > 0) {
        activeRowHeights.push(allRowHeights[i]);
        activeSeeds.push(allSeeds[i]);
        activePreviousSeeds.push(allPreviousSeeds[i]);
        activeTransitionProgresses.push(allTransitionProgresses[i]);
      }
    }
    
    // If no active layers, return undefined (shouldn't happen in practice)
    if (activeRowHeights.length === 0) return undefined;
    
    return {
      rowHeights: activeRowHeights,
      seeds: activeSeeds,
      previousSeeds: activePreviousSeeds,
      transitionProgresses: activeTransitionProgresses,
      orientation: layerOrientation,
      previousOrientation: previousOrientation,
      orientationTransitionProgress: orientationTransitionProgress,
    };
  }, [
    mode,
    g1Rows, g2Rows, g3Rows, g4Rows, g5Rows,
    layer1Seed, layer2Seed, layer3Seed, layer4Seed, layer5Seed,
    layer1PreviousSeed, layer2PreviousSeed, layer3PreviousSeed, layer4PreviousSeed, layer5PreviousSeed,
    layer1TransitionProgress, layer2TransitionProgress, layer3TransitionProgress, layer4TransitionProgress, layer5TransitionProgress,
    layerOrientation,
    previousOrientation,
    orientationTransitionProgress,
  ]);

  // ==============================
  // Resize
  // ==============================
  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ==============================
  // Debounce slider values (30ms delay for smooth rendering)
  // ==============================
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedUnitSize(unitSizeSlider), 30);
    return () => clearTimeout(timeout);
  }, [unitSizeSlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedGridDensity(gridDensitySlider), 30);
    return () => clearTimeout(timeout);
  }, [gridDensitySlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedMaxWeight(maxWeightSlider), 30);
    return () => clearTimeout(timeout);
  }, [maxWeightSlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedWeightMin(weightMinSlider), 30);
    return () => clearTimeout(timeout);
  }, [weightMinSlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedContrast(contrastSlider), 30);
    return () => clearTimeout(timeout);
  }, [contrastSlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedNoiseScale(noiseScaleSlider), 30);
    return () => clearTimeout(timeout);
  }, [noiseScaleSlider]);

  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedMinWidth(minWidthSlider), 30);
    return () => clearTimeout(timeout);
  }, [minWidthSlider]);

  // ==============================
  // Auto-adjust contrast based on mode
  // ==============================
  useEffect(() => {
    if (animationRef.current !== null) {
      cancelAnimationFrame(animationRef.current);
    }

    const startValue = contrastSlider;
    const targetValue = mode === "imageMode" ? 1 : 100;

    if (startValue === targetValue) return;

    const duration = 600;
    const startTime = performance.now();
    const targetFPS = 24;
    const frameInterval = 1000 / targetFPS;
    let lastFrameTime = startTime;
    
    // ✅ Enable adaptive quality during animation
    setIsInteracting(true);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const timeSinceLastFrame = currentTime - lastFrameTime;

      // ✅ Only update at 24fps
      if (timeSinceLastFrame >= frameInterval) {
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        setContrastSlider(startValue + (targetValue - startValue) * eased);
        lastFrameTime = currentTime;

        if (progress >= 1) {
          setContrastSlider(targetValue);
          animationRef.current = null;
          // ✅ Disable adaptive quality after animation
          setIsInteracting(false);
          return;
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [mode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup animations
  useEffect(() => {
    return () => {
      if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);
      if (regenerateAnimationRef.current !== null) cancelAnimationFrame(regenerateAnimationRef.current);
    };
  }, []);

  // ==============================
  // Upload
  // ==============================
  const processFile = useCallback((file: File | undefined | null) => {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => setImage(img);
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  }, []);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    processFile(e.target.files?.[0]);
  }, [processFile]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLButtonElement>) => {
    e.preventDefault();
    processFile(e.dataTransfer.files?.[0]);
  }, [processFile]);

  const handleClearImage = useCallback(() => {
    setImage(null);
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  // ==============================
  // Regenerate transition
  // ==============================
  const handleRegenerate = useCallback(() => {
    if (regenerateAnimationRef.current !== null) {
      cancelAnimationFrame(regenerateAnimationRef.current);
    }

    setPreviousSeed(seed);
    setSeedSlider((prev) => (prev % 100) + 1);
    setRegenerateKey((prev) => prev + 1);

    const duration = 1200;
    const startTime = performance.now();
    setTransitionProgress(0);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      setTransitionProgress(eased);

      if (progress < 1) {
        regenerateAnimationRef.current = requestAnimationFrame(animate);
      } else {
        setTransitionProgress(1);
        regenerateAnimationRef.current = null;
        // ✅ Clear transitionary values after animation completes
        setPreviousSeed(0);
      }
    };

    regenerateAnimationRef.current = requestAnimationFrame(animate);
  }, [seed]);

  // ==============================
  // Reset sliders
  // ==============================
  const handleResetSliders = useCallback(() => {
    if (animationRef.current !== null) cancelAnimationFrame(animationRef.current);

    const start = {
      unitSize: unitSizeSlider,
      gridDensity: gridDensitySlider,
      maxWeight: maxWeightSlider,
      weightMin: weightMinSlider,
      contrast: contrastSlider,
      noiseScale: noiseScaleSlider,
      minWidth: minWidthSlider,
    };

    const target = {
      unitSize: 10,
      gridDensity: 10,
      maxWeight: 51,
      weightMin: 2,
      contrast: mode === "imageMode" ? 1 : 100,
      noiseScale: 27,
      minWidth: 40,
    };

    const duration = 600;
    const startTime = performance.now();
    const targetFPS = 24;
    const frameInterval = 1000 / targetFPS;
    let lastFrameTime = startTime;
    
    // ✅ Enable adaptive quality during animation
    setIsInteracting(true);

    const animate = (t: number) => {
      const elapsed = t - startTime;
      const timeSinceLastFrame = t - lastFrameTime;

      // ✅ Only update at 24fps
      if (timeSinceLastFrame >= frameInterval) {
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        setUnitSizeSlider(start.unitSize + (target.unitSize - start.unitSize) * eased);
        setGridDensitySlider(start.gridDensity + (target.gridDensity - start.gridDensity) * eased);
        setMaxWeightSlider(start.maxWeight + (target.maxWeight - start.maxWeight) * eased);
        setWeightMinSlider(start.weightMin + (target.weightMin - start.weightMin) * eased);
        setContrastSlider(start.contrast + (target.contrast - start.contrast) * eased);
        setNoiseScaleSlider(start.noiseScale + (target.noiseScale - start.noiseScale) * eased);
        setMinWidthSlider(start.minWidth + (target.minWidth - start.minWidth) * eased);
        
        lastFrameTime = t;

        if (progress >= 1) {
          setUnitSizeSlider(target.unitSize);
          setGridDensitySlider(target.gridDensity);
          setMaxWeightSlider(target.maxWeight);
          setWeightMinSlider(target.weightMin);
          setContrastSlider(target.contrast);
          setNoiseScaleSlider(target.noiseScale);
          setMinWidthSlider(target.minWidth);
          animationRef.current = null;
          // ✅ Disable adaptive quality after animation
          setIsInteracting(false);
          return;
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);
  }, [
    mode,
    unitSizeSlider,
    gridDensitySlider,
    maxWeightSlider,
    weightMinSlider,
    contrastSlider,
    noiseScaleSlider,
    minWidthSlider,
  ]);

  // ==============================
  // Preview size
  // ==============================
  const { w: previewWidth, h: previewHeight } = useMemo(() => {
    const padding = 24;
    const sidebarWidth = 360;

    const availableW = Math.max(
      200,
      windowDimensions.width - sidebarWidth - padding * 2,
    );
    const availableH = Math.max(
      200,
      windowDimensions.height - padding * 2,
    );

    const maxW = 1600;
    const maxH = 1200;

    const clampSize = (w: number, h: number) => ({
      w: Math.floor(Math.min(w, maxW)),
      h: Math.floor(Math.min(h, maxH)),
    });

    // IMAGE MODE: use uploaded image ratio
    if (mode === "imageMode" && image) {
      const imgRatio = image.naturalWidth / image.naturalHeight;

      if (availableW / availableH > imgRatio) {
        const h = availableH;
        const w = h * imgRatio;
        return clampSize(w, h);
      } else {
        const w = availableW;
        const h = w / imgRatio;
        return clampSize(w, h);
      }
    }

    // GRADIENT MODE: aspect ratio
    const r = aspectToNumber(gradientAspect);

    // Choose the dimension that fits within the available space
    if (availableW / availableH > r) {
      // Available space is wider than the target aspect ratio
      // Use height as the constraint
      const h = availableH;
      const w = h * r;
      return clampSize(w, h);
    } else {
      // Available space is taller than the target aspect ratio
      // Use width as the constraint
      const w = availableW;
      const h = w / r;
      return clampSize(w, h);
    }
  }, [windowDimensions, mode, image, gradientAspect]);

  // ==============================
  // Export SVG
  // ==============================
  const handleExportSVG = useCallback(() => {
    // IMAGE MODE EXPORT
    if (mode === "imageMode") {
      if (!image) return;

      const width = previewWidth;
      const height = previewHeight;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.drawImage(image, 0, 0, width, height);
      const pixels = ctx.getImageData(0, 0, width, height).data;

      const sampleBrightness = (x: number, y: number) => {
        const ix = Math.max(0, Math.min(width - 1, Math.floor(x)));
        const iy = Math.max(0, Math.min(height - 1, Math.floor(y)));
        const idx = (iy * width + ix) * 4;
        const r = pixels[idx];
        const g = pixels[idx + 1];
        const b = pixels[idx + 2];
        return 0.299 * r + 0.587 * g + 0.114 * b;
      };

      const svgString = generatePlusGridSVG({
        width,
        height,

        contrast,
        brightness,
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

        sampleBrightness,

        seed,
        previousSeed,
        transitionProgress,
        noiseScale,
        smoothness,
        octaves,
        warpAmount,
        warpScale,

        halftoneColor,
        backgroundColor,
      });

      downloadSVG(`image-grid-${Date.now()}.svg`, svgString);
      return;
    }

    // GRADIENT MODE EXPORT
    const width = EXPORT_WIDTH;
    const aspect = aspectToNumber(gradientAspect);
    const height = Math.floor(width / aspect);

    const svgString = generatePlusGridSVG({
      width,
      height,

      contrast,
      brightness,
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

      seed,
      previousSeed,
      transitionProgress,
      noiseScale,
      smoothness,
      octaves,
      warpAmount,
      warpScale,

      halftoneColor,
      backgroundColor,

      // ✅ HARD LAYERING ONLY IN GRADIENT MODE
      layers: layersForGenerator,
    });

    downloadSVG(`gradient-grid-${Date.now()}.svg`, svgString);
  }, [
    mode,
    image,
    previewWidth,
    previewHeight,

    contrast,
    brightness,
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

    seed,
    previousSeed,
    transitionProgress,
    noiseScale,
    smoothness,
    octaves,
    warpAmount,
    warpScale,

    gradientAspect,
    halftoneColor,
    backgroundColor,
    layersForGenerator,
  ]);

  // ==============================
  // Row slider helpers (enforce sum=10)
  // ==============================
  const setLayerRow = useCallback(
    (index: number, value: number) => {
      const v = Math.max(0, Math.min(10, Math.round(value)));

      // get current raw values
      const raw = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];
      const oldValue = raw[index];
      const delta = v - oldValue;

      // If no change, return early
      if (delta === 0) {
        return;
      }

      // Create new array with the changed value
      raw[index] = v;

      // If this layer is being increased from 0, take from the layer immediately above
      if (oldValue === 0 && v > 0 && index > 0) {
        // Find the layer immediately above (first non-zero layer above this one)
        for (let i = index - 1; i >= 0; i--) {
          if (raw[i] > 0) {
            const available = raw[i];
            const toTake = Math.min(v, available);
            raw[i] -= toTake;
            raw[index] = toTake;
            break;
          }
        }
      } else {
        // Normal adjustment: maintain sum = 10
        // Calculate sum of all active layers
        const sum = raw.reduce((a, b) => a + b, 0);
        const diff = sum - 10;

        if (diff !== 0) {
          // Distribute the difference to other non-zero layers (excluding the one we just changed)
          const otherLayers = raw
            .map((val, idx) => ({ idx, val }))
            .filter(item => item.idx !== index && item.val > 0);

          if (otherLayers.length > 0) {
            // Try to distribute evenly, but prefer the last layer
            let remaining = diff;
            
            // First, try to adjust the last active layer
            const lastLayer = otherLayers[otherLayers.length - 1];
            const adjustment = Math.min(Math.abs(remaining), lastLayer.val);
            
            if (remaining > 0) {
              raw[lastLayer.idx] -= adjustment;
              remaining -= adjustment;
            } else if (remaining < 0) {
              raw[lastLayer.idx] += adjustment;
              remaining += adjustment;
            }

            // If still need to adjust, distribute to other layers
            if (remaining !== 0) {
              for (let i = otherLayers.length - 2; i >= 0 && remaining !== 0; i--) {
                const layer = otherLayers[i];
                const adj = Math.min(Math.abs(remaining), layer.val);
                
                if (remaining > 0) {
                  raw[layer.idx] -= adj;
                  remaining -= adj;
                } else {
                  raw[layer.idx] += adj;
                  remaining += adj;
                }
              }
            }
          }
        }
      }

      // Ensure no negative values
      for (let i = 0; i < raw.length; i++) {
        raw[i] = Math.max(0, raw[i]);
      }

      // Final safety check: ensure sum is exactly 10
      const finalSum = raw.reduce((a, b) => a + b, 0);
      if (finalSum !== 10) {
        // Find first non-zero layer and adjust
        for (let i = 0; i < raw.length; i++) {
          if (raw[i] > 0) {
            raw[i] += (10 - finalSum);
            raw[i] = Math.max(0, raw[i]);
            break;
          }
        }
      }

      setG1Rows(raw[0]);
      setG2Rows(raw[1]);
      setG3Rows(raw[2]);
      setG4Rows(raw[3]);
      setG5Rows(raw[4]);
    },
    [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows],
  );

  // ==============================
  // Layer regenerate handler
  // ==============================
  const handleLayerRegenerate = useCallback((layerIndex: number) => {
    const seedSetters = [
      setLayer1SeedSlider,
      setLayer2SeedSlider,
      setLayer3SeedSlider,
      setLayer4SeedSlider,
      setLayer5SeedSlider,
    ];

    const previousSeedSetters = [
      setLayer1PreviousSeedSlider,
      setLayer2PreviousSeedSlider,
      setLayer3PreviousSeedSlider,
      setLayer4PreviousSeedSlider,
      setLayer5PreviousSeedSlider,
    ];

    const progressSetters = [
      setLayer1TransitionProgress,
      setLayer2TransitionProgress,
      setLayer3TransitionProgress,
      setLayer4TransitionProgress,
      setLayer5TransitionProgress,
    ];

    const animationRefs = [
      layer1AnimationRef,
      layer2AnimationRef,
      layer3AnimationRef,
      layer4AnimationRef,
      layer5AnimationRef,
    ];

    const currentSeeds = [
      layer1SeedSlider,
      layer2SeedSlider,
      layer3SeedSlider,
      layer4SeedSlider,
      layer5SeedSlider,
    ];

    const seedSetter = seedSetters[layerIndex];
    const previousSeedSetter = previousSeedSetters[layerIndex];
    const progressSetter = progressSetters[layerIndex];
    const animRef = animationRefs[layerIndex];
    const currentSeed = currentSeeds[layerIndex];

    if (!seedSetter || !previousSeedSetter || !progressSetter || !animRef) return;

    // Cancel existing animation for this layer
    if (animRef.current !== null) {
      cancelAnimationFrame(animRef.current);
    }

    // Save current seed as previous
    previousSeedSetter(currentSeed);

    // ✅ Generate a random seed with enough entropy to prevent collisions
    // Using timestamp + random + layer index ensures uniqueness across all layers
    const timestamp = Date.now();
    const randomComponent = Math.floor(Math.random() * 1000000);
    const layerComponent = (layerIndex + 1) * 7919; // Prime number for better distribution
    const newSeed = ((timestamp + randomComponent + layerComponent) % 100) + 1;
    
    seedSetter(newSeed);
    setRegenerateKey((prev) => prev + 1);

    // Animate transition
    const duration = 1200;
    const startTime = performance.now();
    progressSetter(0);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      progressSetter(eased);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        progressSetter(1);
        animRef.current = null;
        // ✅ Clear transitionary previous seed value after animation completes
        previousSeedSetter(0);
      }
    };

    animRef.current = requestAnimationFrame(animate);
  }, [
    layer1SeedSlider,
    layer2SeedSlider,
    layer3SeedSlider,
    layer4SeedSlider,
    layer5SeedSlider,
  ]);

  // ==============================
  // Regenerate all active layers
  // ==============================
  const handleRegenerateAllLayers = useCallback(() => {
    const rowsArray = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];
    
    // Trigger regeneration for all layers that have rows > 0
    rowsArray.forEach((rows, index) => {
      if (rows > 0) {
        handleLayerRegenerate(index);
      }
    });
  }, [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows, handleLayerRegenerate]);

  // ==============================
  // Weight transition animation for highContrast/invertMode toggles
  // ==============================
  useEffect(() => {
    if (weightTransitionRef.current !== null) {
      cancelAnimationFrame(weightTransitionRef.current);
    }

    const duration = 1200;
    const startTime = performance.now();
    setWeightTransitionProgress(0);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      setWeightTransitionProgress(eased);

      if (progress < 1) {
        weightTransitionRef.current = requestAnimationFrame(animate);
      } else {
        setWeightTransitionProgress(1);
        weightTransitionRef.current = null;
      }
    };

    weightTransitionRef.current = requestAnimationFrame(animate);
  }, [highContrast, invertMode]);

  // ==============================
  // Orientation transition animation
  // ==============================
  useEffect(() => {
    if (orientationTransitionRef.current !== null) {
      cancelAnimationFrame(orientationTransitionRef.current);
    }

    const duration = 1200;
    const startTime = performance.now();
    setOrientationTransitionProgress(0);

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      setOrientationTransitionProgress(eased);

      if (progress < 1) {
        orientationTransitionRef.current = requestAnimationFrame(animate);
      } else {
        setOrientationTransitionProgress(1);
        orientationTransitionRef.current = null;
      }
    };

    orientationTransitionRef.current = requestAnimationFrame(animate);
  }, [layerOrientation]);

  return (
    <div className="bg-black flex items-stretch gap-[4px] relative size-full p-[24px]">
      {/* Main Panel (preview) */}
      <div className="flex-1 min-w-0 flex items-center justify-center bg-[#000000] overflow-hidden">
        {mode === "imageMode" && !image ? (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              className="size-[180px] cursor-pointer text-left"
            >
              <ImageUpload />
            </button>
          </>
        ) : (
          <PlusGridPreview
            mode={mode === "imageMode" ? "image" : "noise"}
            image={mode === "imageMode" ? image : null}
            width={previewWidth}
            height={previewHeight}
            contrast={contrast}
            brightness={brightness}
            regenerateKey={regenerateKey}
            seed={seed}
            previousSeed={previousSeed}
            transitionProgress={transitionProgress}
            noiseScale={noiseScale}
            smoothness={smoothness}
            octaves={octaves}
            warpAmount={warpAmount}
            warpScale={warpScale}
            sigmoidMidpoint={sigmoidMidpoint}
            sigmoidSteepness={sigmoidSteepness}
            unitSize={unitSize}
            sizeRatio={sizeRatio}
            maxWeightRatio={maxWeightRatio}
            minWidth={minWidth}
            gridDensity={gridDensity}
            highContrast={highContrast}
            invertMode={invertMode}
            weightMin={weightMin}
            weightMax={weightMax}
            halftoneColor={halftoneColor}
            backgroundColor={backgroundColor}
            layers={layersForGenerator}
            isInteracting={isInteracting}
            weightTransitionProgress={weightTransitionProgress}
            previousHighContrast={previousHighContrast}
            previousInvertMode={previousInvertMode}
          />
        )}
      </div>

      {/* Right Interface Panel */}
      <Sidebar
        mode={mode}
        setMode={setMode}
        g1Rows={g1Rows}
        g2Rows={g2Rows}
        g3Rows={g3Rows}
        g4Rows={g4Rows}
        g5Rows={g5Rows}
        setLayerRow={setLayerRow}
        handleLayerRegenerate={handleLayerRegenerate}
        layerCount={layerCount}
        layerOrientation={layerOrientation}
        setLayerOrientation={setLayerOrientationWithTransition}
        gradientAspect={gradientAspect}
        setGradientAspect={setGradientAspect}
        unitSizeSlider={unitSizeSlider}
        setUnitSizeSlider={setUnitSizeSlider}
        gridDensitySlider={gridDensitySlider}
        setGridDensitySlider={setGridDensitySlider}
        maxWeightSlider={maxWeightSlider}
        setMaxWeightSlider={setMaxWeightSlider}
        weightMinSlider={weightMinSlider}
        setWeightMinSlider={setWeightMinSlider}
        contrastSlider={contrastSlider}
        setContrastSlider={setContrastSlider}
        noiseScaleSlider={noiseScaleSlider}
        setNoiseScaleSlider={setNoiseScaleSlider}
        minWidthSlider={minWidthSlider}
        setMinWidthSlider={setMinWidthSlider}
        highContrast={highContrast}
        setHighContrast={setHighContrastWithTransition}
        invertMode={invertMode}
        setInvertMode={setInvertModeWithTransition}
        halftoneColor={halftoneColor}
        setHalftoneColor={setHalftoneColor}
        backgroundColor={backgroundColor}
        setBackgroundColor={setBackgroundColor}
        handleResetSliders={handleResetSliders}
        handleExportSVG={handleExportSVG}
        handleClearImage={handleClearImage}
        markInteraction={markInteraction}
        image={image}
      />
    </div>
  );
}