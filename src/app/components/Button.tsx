import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  /** When true, renders the "targeted"/selected state (thicker border). */
  selected?: boolean;
  variant?: ButtonVariant;
  className?: string;
  title?: string;
};

const baseText =
  "font-['Akkurat_LL_TT:Regular',sans-serif] not-italic text-[14px] leading-[20px]";

export default function Button({
  children,
  onClick,
  disabled = false,
  selected = false,
  variant = "secondary",
  className = "",
  title,
}: ButtonProps) {
  let variantClasses = "";

  if (variant === "primary") {
    variantClasses = [
      "bg-white text-[#1b1a18]",
      "hover:enabled:bg-[#dedbda] active:enabled:bg-[#dedbda]",
      "disabled:bg-[#818488] disabled:text-[#b7b8bc] disabled:cursor-not-allowed",
      selected ? "border-2 border-[#b7b8bc]" : "border border-transparent",
    ].join(" ");
  } else if (variant === "secondary") {
    variantClasses = [
      "text-white border border-white",
      selected ? "bg-[#5f6163]" : "",
      "hover:enabled:bg-[#5f6163] active:enabled:bg-[#5f6163]",
      "disabled:border disabled:border-[#b7b8bc] disabled:text-[#b7b8bc] disabled:cursor-not-allowed",
    ].join(" ");
  } else {
    // tertiary — inline, underline affordance
    variantClasses = [
      "text-white",
      "hover:enabled:underline active:enabled:underline underline-offset-4",
      "disabled:text-[#b7b8bc] disabled:cursor-not-allowed disabled:no-underline",
    ].join(" ");
  }

  const paddingClasses =
    variant === "tertiary" ? "" : "px-[24px] py-[8px]";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${baseText} ${paddingClasses} ${variantClasses} flex items-center justify-center gap-[8px] transition-colors ${className} text-[14px]`}
    >
      {children}
    </button>
  );
}
