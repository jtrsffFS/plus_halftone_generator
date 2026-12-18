import { useState, useRef, useEffect, useLayoutEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import AppIcon from "./AppIcon";

export type DropdownOption = { value: string; label: string };

type DropdownProps = {
  value: string;
  options: DropdownOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
};

const ROW_HEIGHT = 36; // p-[8px] + leading-[20px] ≈ 36px per option

export default function Dropdown({
  value,
  options,
  onChange,
  disabled = false,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [openAbove, setOpenAbove] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const selected = options.find((o) => o.value === value);

  // Decide whether to open above or below based on available space.
  useLayoutEffect(() => {
    if (!open || !triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const listHeight = options.length * ROW_HEIGHT;
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    setOpenAbove(spaceBelow < listHeight + 16 && spaceAbove > spaceBelow);
  }, [open, options.length]);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open]);

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        ref={triggerRef}
        onClick={() => !disabled && setOpen((o) => !o)}
        disabled={disabled}
        className="w-full flex items-center justify-between p-[8px] border border-white font-['Akkurat_LL_TT:Regular',sans-serif] not-italic text-[14px] leading-[20px] text-white whitespace-nowrap transition-colors hover:enabled:bg-[#5f6163] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>{selected ? selected.label : ""}</span>
        <AppIcon type={open ? "minus" : "plus"} size="14px" color="#ffffff" />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="options"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.42, 0, 0.58, 1] }}
            className={`absolute left-0 right-0 z-20 overflow-hidden bg-[#3d3d3d] ${
              openAbove ? "bottom-full mb-[-1px]" : "top-full mt-[-1px]"
            }`}
          >
            <div className="flex flex-col">
              {options.map((opt, idx) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`${idx > 0 ? "mt-[-1px]" : ""} w-full flex items-center p-[8px] border border-white text-left font-['Akkurat_LL_TT:Regular',sans-serif] not-italic text-[14px] leading-[20px] whitespace-nowrap transition-colors hover:bg-[#5f6163] ${
                    opt.value === value ? "bg-[#5f6163] text-white" : "text-white"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
