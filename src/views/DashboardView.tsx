import { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Clock,
  Cpu,
  Gauge,
  Globe,
  Radio,
  RefreshCw,
  ShieldAlert,
  Zap,
} from "lucide-react";
import { CountryFlag } from "../components/CountryFlag";
import { GlassSelect } from "../components/GlassSelect";
import { PowerOrb } from "../components/PowerOrb";
import { Sparkline } from "../components/Sparkline";
import { translations } from "../i18n/translations";
import { useVpnStore } from "../store/useVpnStore";
import type { ActiveProtocol, IspProfile, TunnelMode } from "../types/vpn";

function formatBps(bps: number): string {
  if (bps < 1024) return `${bps} B/s`;
  if (bps < 1024 * 1024) return `${(bps / 1024).toFixed(1)} KB/s`;
  return `${(bps / (1024 * 1024)).toFixed(2)} MB/s`;
}

function formatTotalBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function formatUptime(secs: number): string {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
}

function formatProtocol(p: ActiveProtocol): string {
  switch (p) {
    case "masque_h3":
      return "MASQUE H3";
    case "masque_h2":
      return "MASQUE H2";
    case "masque_h2_fragment":
      return "MASQUE H2 + Fragment";
    case "masque_h2_ech":
      return "MASQUE H2 + ECH";
    case "mim_h2":
      return "MASQUE-in-MASQUE H2";
    case "wire_guard":
      return "WireGuard GFW";
    case "gool":
      return "Double-Hop WARP";
    case "gool_masque":
      return "Gool (WG in MASQUE)";
    case "psiphon":
      return "Psiphon";
    case "psiphon_cdn":
      return "Psiphon CDN";
    case "masque_psiphon":
      return "MASQUE + Psiphon";
    case "psiphon_warp":
      return "WARP in Psiphon";
    case "hybrid_sanction":
      return "Anti-Sanction Hybrid";
    case "tor_chain":
      return "Tor Chain";
    case "tor_bridges":
      return "Tor Bridges (obfs4)";
    default:
      return "STANDBY";
  }
}

export function DashboardView() {
  const {
    status,
    telemetry,
    dlHistory,
    ulHistory,
    config,
    toggleConnection,
    updateConfig,
    elevateSelf,
    refreshDiagnostics,
  } = useVpnStore();
  const t = translations[config.language];
  const [refreshingGeo, setRefreshingGeo] = useState(false);

  const isBusy =
    status.state === "connecting" ||
    status.state === "disconnecting" ||
    status.state === "connected";

  const statusLabel = t.status[status.state];
  const statusHint =
    status.state === "connected" || status.state === "connecting"
      ? t.status.tapToDisconnect
      : t.status.tapToConnect;

  const ispOptions: { id: IspProfile; label: string }[] = [
    { id: "auto", label: t.isp.auto },
    { id: "mci", label: t.isp.mci },
    { id: "irancell", label: t.isp.irancell },
    { id: "fixed", label: t.isp.fixed },
  ];

  const tunnelOptions: { id: TunnelMode; label: string }[] = [
    { id: "system_proxy", label: t.tunnel.systemProxy },
    { id: "tun", label: t.tunnel.tun },
  ];

  const handleRefreshGeo = async () => {
    setRefreshingGeo(true);
    await refreshDiagnostics();
    setRefreshingGeo(false);
  };

  return (
    <div className="h-full flex flex-col justify-between gap-4">
      {/* Top Row: Protocol Badge + Exit IP/Country + Error Banner */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <div className="glass-card rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs">
            <Radio
              className={`w-3.5 h-3.5 ${
                status.state === "connected" ? "text-cyan-400" : "text-slate-400"
              }`}
            />
            <span className="text-slate-400">{t.telemetry.protocol}:</span>
            <span className="font-mono font-semibold text-cyan-300">
              {formatProtocol(status.protocol)}
            </span>
          </div>

          {status.state === "connected" && (
            <div
              dir="ltr"
              className="glass-card rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs"
            >
              <CountryFlag code={status.exitCountryCode} />
              <span className="font-mono text-slate-100">{status.exitIp ?? "..."}</span>
              {status.exitCountry && (
                <span className="text-slate-400 font-medium">{status.exitCountry}</span>
              )}
              <button
                onClick={handleRefreshGeo}
                title={t.telemetry.refreshGeo}
                className="text-slate-400 hover:text-cyan-300 transition ms-0.5"
              >
                <RefreshCw
                  className={`w-3 h-3 ${refreshingGeo ? "animate-spin text-cyan-400" : ""}`}
                />
              </button>
            </div>
          )}
        </div>

        {status.error && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/12 border border-rose-500/30 text-xs text-rose-300 max-w-md truncate">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            <span className="truncate">{status.error}</span>
          </div>
        )}
      </div>

      {/* Centerpiece: Interactive Power Orb */}
      <div className="flex items-center justify-center py-0.5">
        <PowerOrb
          state={status.state}
          onClick={toggleConnection}
          label={statusLabel}
          hint={statusHint}
        />
      </div>

      {/* Live Telemetry Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-card glass-card-hover rounded-2xl p-3.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{t.telemetry.download}</span>
            <ArrowDown className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-sm font-semibold text-slate-100">
              {formatBps(telemetry.downloadBps)}
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              {formatTotalBytes(telemetry.totalDownloadBytes)}
            </span>
          </div>
          <Sparkline data={dlHistory} color="#06b6d4" />
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-3.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{t.telemetry.upload}</span>
            <ArrowUp className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-mono text-sm font-semibold text-slate-100">
              {formatBps(telemetry.uploadBps)}
            </span>
            <span className="font-mono text-[10px] text-slate-500">
              {formatTotalBytes(telemetry.totalUploadBytes)}
            </span>
          </div>
          <Sparkline data={ulHistory} color="#a855f7" />
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{t.telemetry.ping}</span>
            <Gauge className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="font-mono text-xl font-semibold text-slate-100 mt-1">
            {telemetry.pingMs !== null ? `${telemetry.pingMs} ms` : "--"}
          </div>
          <div className="text-[11px] font-mono text-slate-500">
            {config.customDns.split(",")[0]}
          </div>
        </div>

        <div className="glass-card glass-card-hover rounded-2xl p-3.5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>{t.telemetry.uptime}</span>
            <Clock className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="font-mono text-xl font-semibold text-slate-100 mt-1">
            {formatUptime(telemetry.uptimeSecs)}
          </div>
          <div className="text-[11px] font-mono text-slate-500">
            SOCKS5 :{status.socksPort}
          </div>
        </div>
      </div>

      {/* Bottom Controls: ISP Smart Profile & Tunnel Mode + Protocol & Country */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {/* ISP Smart Profile */}
        <div className="glass-card rounded-2xl p-3.5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>{t.isp.title}</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {ispOptions.map((opt) => {
              const active = config.ispProfile === opt.id;
              return (
                <button
                  key={opt.id}
                  disabled={isBusy}
                  onClick={() => updateConfig({ ispProfile: opt.id })}
                  className={`px-2.5 py-2 rounded-xl text-xs font-medium transition border text-start ${
                    active
                      ? "bg-cyan-500/15 border-cyan-400/40 text-cyan-200"
                      : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]"
                  } ${isBusy ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tunnel Mode + Protocol & Country */}
        <div className="glass-card rounded-2xl p-3.5 flex flex-col justify-between gap-2.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-300">
            <span>{t.tunnel.title}</span>
            {config.tunnelMode === "tun" && !status.isAdmin && (
              <button
                onClick={elevateSelf}
                className="px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-300 text-[11px] hover:bg-amber-500/25 transition"
              >
                {t.tunnel.elevateBtn}
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {tunnelOptions.map((opt) => {
              const active = config.tunnelMode === opt.id;
              return (
                <button
                  key={opt.id}
                  disabled={isBusy}
                  onClick={async () => {
                    await updateConfig({ tunnelMode: opt.id });
                    if (opt.id === "tun" && !status.isAdmin) {
                      await elevateSelf();
                    }
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition border ${
                    active
                      ? "bg-purple-500/15 border-purple-400/40 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.12)]"
                      : "bg-white/[0.02] border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/[0.05]"
                  } ${isBusy ? "opacity-60 cursor-not-allowed" : ""}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-0.5">
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Cpu className="w-3 h-3 text-cyan-400" />
                <span>{t.tunnel.protocolSelect}</span>
              </label>
              <GlassSelect
                disabled={isBusy}
                accent="cyan"
                value={config.preferredProtocol}
                onChange={(val) => updateConfig({ preferredProtocol: val })}
                options={[
                  { value: "auto", label: t.tunnel.autoOption },
                  { value: "hybrid_sanction", label: "Anti-Sanction Hybrid (Fast + Foreign)" },
                  { value: "masque_h2", label: "MASQUE H2 (Fastest)" },
                  { value: "masque_h2_fragment", label: "MASQUE H2 + Fragment" },
                  { value: "masque_h2_ech", label: "MASQUE H2 + ECH" },
                  { value: "masque_h3", label: "MASQUE H3 (QUIC)" },
                  { value: "mim_h2", label: "MASQUE-in-MASQUE H2" },
                  { value: "wire_guard", label: "WireGuard GFW" },
                  { value: "gool_masque", label: "Gool (WG in MASQUE)" },
                  { value: "gool", label: "Double-Hop WARP" },
                  { value: "psiphon_warp", label: "WARP in Psiphon" },
                  { value: "masque_psiphon", label: "MASQUE + Psiphon" },
                  { value: "psiphon", label: "Psiphon" },
                  { value: "psiphon_cdn", label: "Psiphon CDN (Fronted)" },
                  { value: "tor_chain", label: "Tor Chain (Foreign IP)" },
                  { value: "tor_bridges", label: "Tor Bridges (obfs4)" },
                ]}
              />
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-[11px] text-slate-400">
                <Globe className="w-3 h-3 text-purple-400" />
                <span>{t.tunnel.countrySelect}</span>
              </label>
              <GlassSelect
                disabled={isBusy}
                accent="purple"
                value={config.preferredCountry}
                onChange={(val) => updateConfig({ preferredCountry: val })}
                options={[
                  { value: "auto", label: t.tunnel.autoOption },
                  { value: "!IR", label: t.tunnel.nonIrOption },
                  { value: "DE", label: "Germany (DE)" },
                  { value: "NL", label: "Netherlands (NL)" },
                  { value: "US", label: "United States (US)" },
                  { value: "FR", label: "France (FR)" },
                  { value: "GB", label: "United Kingdom (GB)" },
                  { value: "FI", label: "Finland (FI)" },
                  { value: "SE", label: "Sweden (SE)" },
                  { value: "CA", label: "Canada (CA)" },
                  { value: "SG", label: "Singapore (SG)" },
                ]}
              />
            </div>
          </div>

          {config.tunnelMode === "tun" && !status.isAdmin && (
            <div className="text-[11px] text-amber-300/90">
              {t.tunnel.adminRequired}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
