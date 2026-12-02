import { getCurrentWindow } from "@tauri-apps/api/window";
import { Globe, Minus, ShieldCheck, X } from "lucide-react";
import kmLogo from "../assets/km-logo.png";
import { useVpnStore } from "../store/useVpnStore";
import { translations } from "../i18n/translations";

export function TitleBar() {
  const { status, config, updateConfig } = useVpnStore();
  const t = translations[config.language];
  const appWindow = getCurrentWindow();

  const statusDotClass =
    status.state === "connected"
      ? "bg-cyan-400 shadow-[0_0_10px_#06b6d4]"
      : status.state === "connecting"
        ? "bg-purple-400 animate-pulse shadow-[0_0_10px_#a855f7]"
        : status.state === "error"
          ? "bg-rose-500 shadow-[0_0_10px_#f43f5e]"
          : "bg-slate-500";

  return (
    <header
      data-tauri-drag-region
      className="h-12 px-4 flex items-center justify-between border-b border-white/10 bg-white/[0.025] select-none shrink-0"
    >
      <div data-tauri-drag-region className="flex items-center gap-3">
        <img
          src={kmLogo}
          alt="KM VPN"
          className="w-7 h-7 rounded-lg object-cover border border-white/10 shadow-sm"
        />

        <div data-tauri-drag-region className="flex items-center gap-2.5">
          <span className="font-semibold text-sm tracking-wide text-slate-100">
            {t.appName}
          </span>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            {t.appSubtitle}
          </span>
          <span className={`w-2 h-2 rounded-full ${statusDotClass}`} />
        </div>
      </div>

      <div className="flex items-center gap-2">
        {status.isAdmin && (
          <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-[10px] font-mono text-cyan-300">
            <ShieldCheck className="w-3 h-3" />
            <span>ADMIN</span>
          </div>
        )}

        <button
          onClick={() =>
            updateConfig({ language: config.language === "fa" ? "en" : "fa" })
          }
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 transition"
          title="Switch Language (FA / EN)"
        >
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>{config.language === "fa" ? "EN" : "FA"}</span>
        </button>

        <button
          onClick={() => appWindow.minimize()}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition"
          aria-label="Minimize"
        >
          <Minus className="w-4 h-4" />
        </button>

        <button
          onClick={() => appWindow.close()}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
          aria-label="Close to Tray"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
