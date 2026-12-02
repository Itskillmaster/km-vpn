import { motion } from "framer-motion";
import { Loader2, Power } from "lucide-react";
import type { ConnectionState } from "../types/vpn";

interface PowerOrbProps {
  state: ConnectionState;
  onClick: () => void;
  label: string;
  hint: string;
}

export function PowerOrb({ state, onClick, label, hint }: PowerOrbProps) {
  const isConnected = state === "connected";
  const isConnecting = state === "connecting" || state === "disconnecting";
  const isError = state === "error";

  const accentStroke = isConnected
    ? "#22d3ee"
    : isConnecting
      ? "#c084fc"
      : isError
        ? "#fb7185"
        : "#64748b";

  const ringColor = isConnected
    ? "border-cyan-400/45"
    : isConnecting
      ? "border-purple-400/50"
      : isError
        ? "border-rose-500/45"
        : "border-slate-500/20";

  const haloGradient = isConnected
    ? "radial-gradient(circle, rgba(6,182,212,0.28) 0%, transparent 70%)"
    : isConnecting
      ? "radial-gradient(circle, rgba(168,85,247,0.3) 0%, transparent 70%)"
      : isError
        ? "radial-gradient(circle, rgba(244,63,94,0.22) 0%, transparent 70%)"
        : "radial-gradient(circle, rgba(148,163,184,0.08) 0%, transparent 70%)";

  const orbBg = isConnected
    ? "bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.34),rgba(6,182,212,0.12)_55%,rgba(5,5,7,0.96))] border-cyan-400/70 shadow-[0_0_50px_rgba(6,182,212,0.4),inset_0_1px_16px_rgba(34,211,238,0.3)]"
    : isConnecting
      ? "bg-[radial-gradient(circle_at_30%_25%,rgba(192,132,252,0.32),rgba(168,85,247,0.12)_55%,rgba(5,5,7,0.96))] border-purple-400/70 shadow-[0_0_45px_rgba(168,85,247,0.38),inset_0_1px_14px_rgba(192,132,252,0.28)]"
      : isError
        ? "bg-[radial-gradient(circle_at_30%_25%,rgba(251,113,133,0.28),rgba(244,63,94,0.1)_55%,rgba(5,5,7,0.96))] border-rose-500/60 shadow-[0_0_38px_rgba(244,63,94,0.28)]"
        : "bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.1),rgba(255,255,255,0.02)_55%,rgba(5,5,7,0.98))] border-white/15 hover:border-cyan-400/45 shadow-[0_12px_32px_rgba(0,0,0,0.75),inset_0_1px_10px_rgba(255,255,255,0.08)]";

  const iconColor = isConnected
    ? "text-cyan-200 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]"
    : isConnecting
      ? "text-purple-200 drop-shadow-[0_0_10px_rgba(192,132,252,0.8)]"
      : isError
        ? "text-rose-300"
        : "text-slate-300";

  return (
    <div className="flex flex-col items-center gap-3.5">
      <div className="relative flex items-center justify-center w-48 h-48">
        {/* Lightweight Static Radial Halo (zero blur-filter cost) */}
        <div
          className="absolute -inset-4 rounded-full pointer-events-none transition-all duration-500"
          style={{ background: haloGradient }}
        />

        {/* Outer Precision Orbital Arc Ring (GPU transform only) */}
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full pointer-events-none will-change-transform"
          animate={
            isConnecting
              ? { rotate: 360 }
              : isConnected
                ? { rotate: 360 }
                : { rotate: 0 }
          }
          transition={
            isConnecting
              ? { duration: 2.2, repeat: Infinity, ease: "linear" }
              : isConnected
                ? { duration: 28, repeat: Infinity, ease: "linear" }
                : { duration: 0.4 }
          }
        >
          <circle
            cx="100"
            cy="100"
            r="94"
            fill="none"
            stroke={accentStroke}
            strokeOpacity={isConnected || isConnecting ? "0.45" : "0.18"}
            strokeWidth="1.25"
            strokeDasharray="32 18 8 18"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Middle Dashed Ring */}
        <div
          className={`absolute inset-4 rounded-full border border-dashed transition-colors duration-300 ${ringColor}`}
        />

        {/* Inner Ring */}
        <div
          className={`absolute inset-7 rounded-full border transition-colors duration-300 ${ringColor}`}
        />

        {/* Core Interactive Sphere */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.94 }}
          onClick={onClick}
          className={`relative z-10 w-32 h-32 rounded-full border flex items-center justify-center transition-colors duration-300 ${orbBg}`}
        >
          {isConnecting ? (
            <Loader2 className={`w-10 h-10 animate-spin ${iconColor}`} />
          ) : (
            <Power className={`w-10 h-10 transition-colors duration-300 ${iconColor}`} />
          )}
        </motion.button>
      </div>

      <div className="text-center space-y-1">
        <div
          className={`text-base font-semibold tracking-tight ${
            isConnected
              ? "text-cyan-200"
              : isConnecting
                ? "text-purple-200"
                : isError
                  ? "text-rose-300"
                  : "text-slate-100"
          }`}
        >
          {label}
        </div>
        <div className="text-xs text-slate-400">{hint}</div>
      </div>
    </div>
  );
}
