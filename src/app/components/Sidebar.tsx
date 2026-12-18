import type { ReactNode } from "react";
import Slider from "./Slider";
import Button from "./Button";
import Dropdown from "./Dropdown";
import AppIcon from "./AppIcon";
import svgPaths from "../../imports/HalftoneGenerator/svg-n07m1027bc";

type SidebarProps = {
  mode: "gradientMode" | "imageMode";
  setMode: (mode: "gradientMode" | "imageMode") => void;

  // Layer rows
  g1Rows: number;
  g2Rows: number;
  g3Rows: number;
  g4Rows: number;
  g5Rows: number;
  setLayerRow: (index: number, value: number) => void;
  handleLayerRegenerate: (index: number) => void;

  // Layer count (for disabling orientation when only 1 layer)
  layerCount: number;

  // Layer orientation
  layerOrientation: "horizontal" | "vertical";
  setLayerOrientation: (orientation: "horizontal" | "vertical") => void;

  // Gradient aspect
  gradientAspect: string;
  setGradientAspect: (aspect: any) => void;

  // Sliders
  unitSizeSlider: number;
  setUnitSizeSlider: (value: number) => void;
  gridDensitySlider: number;
  setGridDensitySlider: (value: number) => void;
  maxWeightSlider: number;
  setMaxWeightSlider: (value: number) => void;
  weightMinSlider: number;
  setWeightMinSlider: (value: number) => void;
  contrastSlider: number;
  setContrastSlider: (value: number) => void;
  noiseScaleSlider: number;
  setNoiseScaleSlider: (value: number) => void;
  minWidthSlider: number;
  setMinWidthSlider: (value: number) => void;

  // Checkboxes
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  invertMode: boolean;
  setInvertMode: (value: boolean) => void;

  // Colors
  halftoneColor: string;
  setHalftoneColor: (value: string) => void;
  backgroundColor: string;
  setBackgroundColor: (value: string) => void;

  // Handlers
  handleResetSliders: () => void;
  handleExportSVG: () => void;
  handleClearImage: () => void;
  markInteraction: () => void;

  // Image state
  image: HTMLImageElement | null;
};

const COLOR_OPTIONS = [
  { value: "#ffffff", label: "White 00" },
  { value: "#F2ECE9", label: "Alabaster 10" },
  { value: "#DEDBDA", label: "Alabaster 20" },
  { value: "#CBCACB", label: "Alabaster 30" },
  { value: "#B7B8BC", label: "Aluminum 40" },
  { value: "#A3A7AD", label: "Aluminum 50" },
  { value: "#818488", label: "Aluminum 60" },
  { value: "#5F6163", label: "Steel 70" },
  { value: "#3D3D3D", label: "Steel 80" },
  { value: "#1B1A18", label: "Steel 90" },
  { value: "#000000", label: "Black 100" },
];

const ASPECT_OPTIONS = [
  { value: "1:1", label: "1:1 (Square)" },
  { value: "4:3", label: "4:3" },
  { value: "3:2", label: "3:2" },
  { value: "16:9", label: "16:9" },
  { value: "2:3", label: "2:3 (Portrait)" },
  { value: "3:4", label: "3:4 (Portrait)" },
  { value: "9:16", label: "9:16 (Portrait)" },
];

// Small F+S logo box from the imported design.
function LogoBox() {
  return (
    <div className="overflow-clip relative shrink-0 size-[48px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <path d="M48 0H0V48H48V0Z" fill="white" />
      </svg>
      <div className="absolute inset-[37.28%_17.76%_38.53%_19.05%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30.3319 11.6096">
          <g>
            <path d={svgPaths.p33feb580} fill="#1B1A18" />
            <path d={svgPaths.pb1e3f00} fill="#1B1A18" />
            <path d={svgPaths.p1e197500} fill="#1B1A18" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function SectionTitle({ children, dimmed }: { children: ReactNode; dimmed?: boolean }) {
  return (
    <h3 className={`text-[14px] leading-[20px] ${dimmed ? "text-[#b7b8bc]" : "text-white"}`}>
      {children}
    </h3>
  );
}

function SubTitle({ children, dimmed }: { children: ReactNode; dimmed?: boolean }) {
  return (
    <p className={`font-['Akkurat_LL_TT:Regular',sans-serif] font-normal text-[14px] leading-[20px] ${dimmed ? "text-[#b7b8bc]" : "text-white"}`}>
      {children}
    </p>
  );
}

export default function Sidebar({
  mode,
  setMode,
  g1Rows,
  g2Rows,
  g3Rows,
  g4Rows,
  g5Rows,
  setLayerRow,
  handleLayerRegenerate,
  layerCount,
  layerOrientation,
  setLayerOrientation,
  gradientAspect,
  setGradientAspect,
  unitSizeSlider,
  setUnitSizeSlider,
  gridDensitySlider,
  setGridDensitySlider,
  maxWeightSlider,
  setMaxWeightSlider,
  weightMinSlider,
  setWeightMinSlider,
  contrastSlider,
  setContrastSlider,
  noiseScaleSlider,
  setNoiseScaleSlider,
  minWidthSlider,
  setMinWidthSlider,
  highContrast,
  setHighContrast,
  invertMode,
  setInvertMode,
  halftoneColor,
  setHalftoneColor,
  backgroundColor,
  setBackgroundColor,
  handleResetSliders,
  handleExportSVG,
  handleClearImage,
  markInteraction,
  image,
}: SidebarProps) {
  const layerRows = [g1Rows, g2Rows, g3Rows, g4Rows, g5Rows];

  return (
    <div className="flex flex-col gap-[4px] h-full shrink-0 w-[356px]">
      {/* Title Panel */}
      <div className="bg-[#1b1a18] flex items-center justify-between gap-[16px] p-[16px] shrink-0">
        <LogoBox />
        <p className="font-['Akkurat_LL_TT:Bold',sans-serif] leading-[24px] text-right text-white text-[16px]" style={{ fontWeight: 700 }}>
          Plus Halftone Generator
        </p>
      </div>

      {/* Body (scrollable) */}
      <div className="bg-[#3d3d3d] flex-1 min-h-0 overflow-y-auto [scrollbar-gutter:stable_both-edges]">
        <div className="flex flex-col gap-[36px] p-[16px]">
          {/* Input Mode Section */}
          <div className="flex flex-col gap-[12px] w-full">
            <SectionTitle>Input Mode</SectionTitle>
            <div className="flex gap-[12px] w-full">
              <Button
                className="flex-1"
                variant="secondary"
                selected={mode === "gradientMode"}
                onClick={() => {
                  setMode("gradientMode");
                  setInvertMode(false);
                }}
              >
                Gradient
              </Button>
              <Button
                className="flex-1"
                variant="secondary"
                selected={mode === "imageMode"}
                onClick={() => {
                  setMode("imageMode");
                  setInvertMode(true);
                }}
              >
                Image
              </Button>
            </div>
          </div>

          {/* Gradient Section */}
          <div className="flex flex-col gap-[12px] w-full">
            <SectionTitle dimmed={mode === "imageMode"}>Gradient</SectionTitle>

            <div className="flex flex-col gap-[24px] w-full">
              {/* Layer Row Sliders */}
              <div className="flex flex-col gap-[24px]">
                {layerRows.map((rows, i) => {
                  // Layer i disabled if imageMode, or (for i>0) the previous layer has 0 rows.
                  const sliderDisabled =
                    mode === "imageMode" || (i > 0 && layerRows[i - 1] === 0);
                  const regenDisabled = mode === "imageMode" || rows === 0;
                  return (
                    <Slider
                      key={`layer-${i}`}
                      label={`Layer ${i + 1} Rows`}
                      value={rows}
                      onChange={(v) => setLayerRow(i, v)}
                      min={0}
                      max={10}
                      step={1}
                      disabled={sliderDisabled}
                      onInteraction={markInteraction}
                      onRegenerate={() => handleLayerRegenerate(i)}
                      regenerateDisabled={regenDisabled}
                      regenerateTitle={`Regenerate Layer ${i + 1}`}
                    />
                  );
                })}
              </div>

              {/* Layer Orientation */}
              <div className="flex flex-col gap-[12px] w-full">
                <SubTitle dimmed={mode === "imageMode" || layerCount < 2}>
                  Layer Orientation
                </SubTitle>
                <div className="flex gap-[12px] w-full">
                  <Button
                    className="flex-1 basis-0 min-w-0"
                    variant="secondary"
                    selected={layerOrientation === "horizontal"}
                    disabled={mode === "imageMode" || layerCount < 2}
                    onClick={() => setLayerOrientation("horizontal")}
                  >
                    Horizontal
                  </Button>
                  <Button
                    className="flex-1 basis-0 min-w-0"
                    variant="secondary"
                    selected={layerOrientation === "vertical"}
                    disabled={mode === "imageMode" || layerCount < 2}
                    onClick={() => setLayerOrientation("vertical")}
                  >
                    Vertical
                  </Button>
                </div>
              </div>

              {/* Aspect Ratio */}
              <div className="flex flex-col gap-[12px] w-full">
                <SubTitle dimmed={mode === "imageMode"}>Aspect Ratio</SubTitle>
                <Dropdown
                  value={gradientAspect}
                  options={ASPECT_OPTIONS}
                  onChange={(v) => setGradientAspect(v as any)}
                  disabled={mode === "imageMode"}
                />
              </div>
            </div>
          </div>

          {/* Halftone Section */}
          <div className="flex flex-col gap-[12px] w-full">
            <SectionTitle>Halftone</SectionTitle>

            <div className="flex flex-col gap-[24px] w-full">
              <div className="flex flex-col gap-[24px]">
                <Slider label="Unit Size" value={unitSizeSlider} onChange={setUnitSizeSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Grid Density" value={gridDensitySlider} onChange={setGridDensitySlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Weight Max" value={maxWeightSlider} onChange={setMaxWeightSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Weight Min" value={weightMinSlider} onChange={setWeightMinSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Contrast" value={contrastSlider} onChange={setContrastSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Noise Scale" value={noiseScaleSlider} onChange={setNoiseScaleSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
                <Slider label="Min Width" value={minWidthSlider} onChange={setMinWidthSlider} min={1} max={100} step={1} onInteraction={markInteraction} />
              </div>

              {/* Reset + toggles */}
              <div className="flex flex-col gap-[12px]">
                <Button variant="secondary" className="w-full" onClick={handleResetSliders}>
                  Reset to Defaults
                </Button>
                <div className="flex gap-[12px] w-full">
                  <Button
                    className="flex-1"
                    variant="secondary"
                    selected={highContrast}
                    onClick={() => setHighContrast(!highContrast)}
                  >
                    High Contrast
                  </Button>
                  <Button
                    className="flex-1"
                    variant="secondary"
                    selected={invertMode}
                    onClick={() => setInvertMode(!invertMode)}
                  >
                    Invert
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Color Section */}
          <div className="flex flex-col gap-[12px] w-full">
            <SectionTitle>Color</SectionTitle>
            <div className="flex flex-col gap-[24px] w-full">
              <div className="flex flex-col gap-[12px] w-full">
                <SubTitle>Halftone Color</SubTitle>
                <Dropdown value={halftoneColor} options={COLOR_OPTIONS} onChange={setHalftoneColor} />
              </div>
              <div className="flex flex-col gap-[12px] w-full">
                <SubTitle>Background Color</SubTitle>
                <Dropdown value={backgroundColor} options={COLOR_OPTIONS} onChange={setBackgroundColor} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step Navigation (sticky footer) */}
      <div className="flex gap-[4px] shrink-0 w-full">
        <Button
          variant="primary"
          className="flex-1 basis-0 min-w-0"
          onClick={handleExportSVG}
          disabled={mode === "imageMode" && !image}
        >
          SVG
          <AppIcon type="download" size="14px" color={mode === "imageMode" && !image ? "#b7b8bc" : "#1B1A18"} />
        </Button>
        <Button
          variant="secondary"
          className="flex-1 basis-0 min-w-0"
          onClick={handleClearImage}
          disabled={mode === "gradientMode" || !image}
        >
          Clear Image
        </Button>
      </div>
    </div>
  );
}
