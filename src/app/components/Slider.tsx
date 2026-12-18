import AppIcon from "./AppIcon";

type SliderProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  onInteraction?: () => void;
  // Optional regenerate control rendered inline with the track (used for layers).
  onRegenerate?: () => void;
  regenerateDisabled?: boolean;
  regenerateTitle?: string;
};

const pad = (n: number) => String(Math.round(n)).padStart(3, "0");

export default function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  disabled = false,
  onInteraction,
  onRegenerate,
  regenerateDisabled = false,
  regenerateTitle,
}: SliderProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseFloat(e.target.value));
    if (onInteraction) {
      onInteraction();
    }
  };

  const textColor = disabled ? "text-[#b7b8bc]" : "text-white";

  // Track + poles block. Height = 2 (track) + 19 (gap) + 8 (poles) = 29px.
  // The group reserves 36px and aligns to the bottom so the 16px handle
  // (which overhangs the 2px track by 7px) tops-out level with the 36px
  // regenerate button, and the poles baseline sits on the group's bottom.
  const trackAndPoles = (
    <div className="flex-1 min-w-0 flex flex-col gap-[19px]">
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className={`w-full h-[2px] appearance-none slider-thumb bg-white ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
      />
      <div
        className={`flex justify-between items-center font-['Akkurat_LL_TT:Regular',sans-serif] text-[10px] leading-[8px] ${textColor}`}
        style={{ fontFeatureSettings: '"lnum", "tnum"' }}
      >
        <span>{pad(min)}</span>
        <span>{pad(max)}</span>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-[12px] w-full">
      <div className="flex justify-between items-center">
        <label className={`font-['Akkurat_LL_TT:Regular',sans-serif] font-normal leading-[20px] ${textColor} text-[14px]`}>
          {label}
        </label>
        <span
          className={`font-['Akkurat_LL_TT:Regular',sans-serif] font-normal text-[14px] leading-[20px] ${textColor}`}
          style={{ fontFeatureSettings: '"lnum", "tnum"' }}
        >
          {Math.round(value)}
        </span>
      </div>

      <div className="flex gap-[12px] items-end w-full h-[36px]">
        {trackAndPoles}
        {onRegenerate && (
          <button
            onClick={onRegenerate}
            disabled={regenerateDisabled}
            title={regenerateTitle}
            className="shrink-0 size-[36px] flex items-center justify-center border border-white transition-colors hover:enabled:bg-[#5f6163] active:enabled:bg-[#5f6163] disabled:border-[#b7b8bc] disabled:cursor-not-allowed"
          >
            <AppIcon type="reset" size="16px" color={regenerateDisabled ? "#b7b8bc" : "#ffffff"} />
          </button>
        )}
      </div>
    </div>
  );
}
