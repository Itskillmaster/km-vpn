import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronUp } from "lucide-react";

export interface GlassSelectOption {
  value: string;
  label: string;
}

interface GlassSelectProps {
  value: string;
  options: GlassSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  accent?: "cyan" | "purple";
  direction?: "up" | "down";
}

export function GlassSelect({
  value,
  options,
  onChange,
  disabled = false,
  accent = "cyan",
  direction = "up",
}: GlassSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const borderActive =
    accent === "cyan"
      ? "border-cyan-400/50 shadow-[0_0_18px_rgba(6,182,212,0.18)]"
      : "border-purple-400/50 shadow-[0_0_18px_rgba(168,85,247,0.18)]";

  const itemActive =
    accent === "cyan"
      ? "bg-cyan-500/15 text-cyan-200 border-cyan-400/30"
      : "bg-purple-500/15 text-purple-200 border-purple-400/30";

  const checkColor = accent === "cyan" ? "text-cyan-400" : "text-purple-400";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all border bg-white/[0.04] hover:bg-white/[0.07] text-slate-100 ${
          open ? borderActive : "border-white/10"
        } ${disabled ? "opacity-55 cursor-not-allowed" : "cursor-pointer"}`}
      >
        <span className="truncate">{selected?.label}</span>
        <ChevronUp
          className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform duration-200 ${
            direction === "down"
              ? open
                ? ""
                : "rotate-180"
              : open
                ? "rotate-180 text-slate-200"
                : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: direction === "up" ? 8 : -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: direction === "up" ? 6 : -6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={`absolute ${
              direction === "up"
                ? "bottom-full mb-2 shadow-[0_-12px_36px_rgba(0,0,0,0.75)]"
                : "top-full mt-2 shadow-[0_12px_36px_rgba(0,0,0,0.75)]"
            } start-0 end-0 z-50 rounded-2xl border border-white/15 bg-[#0c0e16]/95 backdrop-blur-xl p-1.5 max-h-52 overflow-y-auto space-y-0.5`}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs transition border ${
                    isSelected
                      ? itemActive
                      : "border-transparent text-slate-300 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className={`w-3.5 h-3.5 shrink-0 ${checkColor}`} />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
