import { useState } from "react";
import {
  Activity,
  Check,
  Download,
  Globe,
  Lock,
  Radar,
  RefreshCw,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { GlassSelect } from "../components/GlassSelect";
import { translations } from "../i18n/translations";
import { useVpnStore } from "../store/useVpnStore";

export function SettingsView() {
  const {
    config,
    binaryStatus,
    releaseInfo,
    updateProgress,
    isCheckingUpdate,
    updateConfig,
    toggleAutostart,
    checkCoreUpdate,
    downloadCoreUpdate,
    resetConnectionCache,
  } = useVpnStore();
  const t = translations[config.language];
  const [cacheResetDone, setCacheResetDone] = useState(false);

  const handleResetCache = async () => {
    await resetConnectionCache();
    setCacheResetDone(true);
    setTimeout(() => setCacheResetDone(false), 2000);
  };

  const renderToggle = (checked: boolean, onToggle: () => void) => (
    <button
      onClick={onToggle}
      className={`w-12 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
        checked ? "bg-cyan-500" : "bg-white/15"
      }`}
    >
      <div
        className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
          checked
            ? config.language === "fa"
              ? "-translate-x-6"
              : "translate-x-6"
            : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-4 pb-2">
      <div>
        <h2 className="text-lg font-semibold text-slate-100">{t.settings.title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{t.settings.subtitle}</p>
      </div>

      {/* Foreign Exit IP (Double-Hop) */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.foreignExitTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.foreignExitDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.foreignExit, () =>
          updateConfig({ foreignExit: !config.foreignExit })
        )}
      </div>

      {/* Clean IP / Tor Chain */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-400/25 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.cleanIpTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.cleanIpDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.cleanIpChain, () =>
          updateConfig({ cleanIpChain: !config.cleanIpChain })
        )}
      </div>

      {/* TLS ClientHello Fragmentation */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.fragmentTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.fragmentDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.enableFragment, () =>
          updateConfig({ enableFragment: !config.enableFragment })
        )}
      </div>

      {/* Encrypted Client Hello (ECH) */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-400/25 flex items-center justify-center shrink-0">
            <Lock className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.echTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.echDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.enableEch, () =>
          updateConfig({ enableEch: !config.enableEch })
        )}
      </div>

      {/* Auto-Reconnect Watchdog */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.autoReconnectTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.autoReconnectDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.autoReconnect, () =>
          updateConfig({ autoReconnect: !config.autoReconnect })
        )}
      </div>

      {/* Gateway Scan Mode */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4 relative z-30">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
            <Radar className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.scanModeLabel}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              turbo / balanced / ironclad / thorough
            </div>
          </div>
        </div>
        <div className="w-48 shrink-0">
          <GlassSelect
            direction="down"
            accent="cyan"
            value={config.scanMode}
            onChange={(val) => updateConfig({ scanMode: val })}
            options={[
              { value: "turbo", label: "Turbo (Fastest)" },
              { value: "balanced", label: "Balanced" },
              { value: "ironclad", label: "Ironclad (Verified)" },
              { value: "thorough", label: "Thorough (Deep)" },
            ]}
          />
        </div>
      </div>

      {/* Obfuscation (Noize) Profile */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4 relative z-20">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-500/10 border border-purple-400/25 flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4 text-purple-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.noizeLabel}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              gfw / aggressive / firewall / light
            </div>
          </div>
        </div>
        <div className="w-48 shrink-0">
          <GlassSelect
            direction="down"
            accent="purple"
            value={config.noizeProfile}
            onChange={(val) => updateConfig({ noizeProfile: val })}
            options={[
              { value: "auto", label: "Auto (By ISP)" },
              { value: "gfw", label: "GFW (Strict DPI)" },
              { value: "aggressive", label: "Aggressive" },
              { value: "firewall", label: "Firewall" },
              { value: "light", label: "Light" },
            ]}
          />
        </div>
      </div>

      {/* Tunnel DNS Resolvers */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4 relative z-10">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shrink-0">
            <Globe className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.dnsLabel}
            </div>
            <div className="text-xs text-slate-400 mt-0.5 font-mono">
              {config.customDns}
            </div>
          </div>
        </div>
        <div className="w-48 shrink-0">
          <GlassSelect
            direction="down"
            accent="cyan"
            value={config.customDns}
            onChange={(val) => updateConfig({ customDns: val })}
            options={[
              { value: "1.1.1.1,1.0.0.1", label: "Cloudflare (1.1.1.1)" },
              { value: "8.8.8.8,8.8.4.4", label: "Google (8.8.8.8)" },
              { value: "9.9.9.9,149.112.112.112", label: "Quad9 (9.9.9.9)" },
            ]}
          />
        </div>
      </div>

      {/* Auto-Connect */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.autoConnectTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.autoConnectDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.autoConnect, () =>
          updateConfig({ autoConnect: !config.autoConnect })
        )}
      </div>

      {/* Start with Windows */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-center shrink-0">
            <Terminal className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.autostartTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.autostartDesc}
            </div>
          </div>
        </div>
        {renderToggle(config.startWithWindows, () =>
          toggleAutostart(!config.startWithWindows)
        )}
      </div>

      {/* Reset Protocol & Endpoint Cache */}
      <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-400/25 flex items-center justify-center shrink-0">
            <RotateCcw className="w-4 h-4 text-rose-400" />
          </div>
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.resetCacheTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.resetCacheDesc}
            </div>
          </div>
        </div>
        <button
          onClick={handleResetCache}
          className="px-3.5 py-2 rounded-xl bg-rose-500/12 hover:bg-rose-500/22 border border-rose-400/30 text-xs font-medium text-rose-200 flex items-center gap-1.5 transition shrink-0"
        >
          {cacheResetDone ? (
            <Check className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <RotateCcw className="w-3.5 h-3.5" />
          )}
          <span>{cacheResetDone ? t.settings.resetCacheDone : t.settings.resetCacheBtn}</span>
        </button>
      </div>

      {/* Core Auto-Updater */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-sm font-medium text-slate-100">
              {t.settings.updaterTitle}
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              {t.settings.updaterDesc}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={checkCoreUpdate}
              disabled={isCheckingUpdate || updateProgress !== null}
              className="px-3.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 flex items-center gap-1.5 transition disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-cyan-400 ${
                  isCheckingUpdate ? "animate-spin" : ""
                }`}
              />
              <span>
                {isCheckingUpdate ? t.settings.checking : t.settings.checkUpdate}
              </span>
            </button>

            {releaseInfo?.downloadUrl && (
              <button
                onClick={downloadCoreUpdate}
                disabled={updateProgress !== null}
                className="px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-xs font-medium text-cyan-200 flex items-center gap-1.5 transition disabled:opacity-50"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {updateProgress !== null
                    ? `${t.settings.downloading} ${updateProgress}%`
                    : t.settings.installUpdate}
                </span>
              </button>
            )}
          </div>
        </div>

        {releaseInfo && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
            <span className="text-slate-400">
              {t.settings.latestVersion}{" "}
              <span className="font-mono text-cyan-300">{releaseInfo.tagName}</span>
            </span>
            {releaseInfo.assetName && (
              <span className="font-mono text-slate-400">
                {releaseInfo.assetName}
              </span>
            )}
          </div>
        )}

        {updateProgress !== null && (
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-cyan-400 transition-all duration-200"
              style={{ width: `${updateProgress}%` }}
            />
          </div>
        )}

        {/* Sidecar Binary Status */}
        {binaryStatus && (
          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px] font-mono">
            <span className="text-slate-400">{t.settings.binariesTitle}:</span>
            <span
              className={`px-2 py-0.5 rounded ${
                binaryStatus.aetherExists
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "bg-rose-500/15 text-rose-300"
              }`}
            >
              aether.exe {binaryStatus.aetherExists ? "OK" : "MISSING"}
            </span>
            <span
              className={`px-2 py-0.5 rounded ${
                binaryStatus.tun2socksExists
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "bg-slate-500/15 text-slate-400"
              }`}
            >
              tun2socks.exe {binaryStatus.tun2socksExists ? "OK" : "MISSING"}
            </span>
            <span
              className={`px-2 py-0.5 rounded ${
                binaryStatus.wintunExists
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "bg-slate-500/15 text-slate-400"
              }`}
            >
              wintun.dll {binaryStatus.wintunExists ? "OK" : "MISSING"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
