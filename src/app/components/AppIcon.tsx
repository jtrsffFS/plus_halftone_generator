import type { CSSProperties } from "react";
import Icon from "../../imports/Icon";

type IconType =
  | "reset"
  | "download"
  | "plus"
  | "minus"
  | "media"
  | "undo"
  | "redo";

type IconSize = "14px" | "16px" | "20px" | "24px" | "28px";

type AppIconProps = {
  type: IconType;
  size?: IconSize;
  /** Icon fill color — the imported icons read `var(--fill-0)`. */
  color?: string;
  className?: string;
};

/**
 * Wraps the imported Figma Icon component and drives its color through the
 * `--fill-0` CSS variable so we can render the (dark) icons on dark surfaces.
 */
export default function AppIcon({
  type,
  size = "16px",
  color = "#1B1A18",
  className,
}: AppIconProps) {
  return (
    <span
      className={`inline-flex items-center justify-center ${className ?? ""}`}
      style={{ ["--fill-0" as keyof CSSProperties]: color } as CSSProperties}
    >
      <Icon type={type} size={size} />
    </span>
  );
}
