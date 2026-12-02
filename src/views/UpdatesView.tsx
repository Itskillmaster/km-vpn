import { motion } from "framer-motion";
import {
  ArrowUpCircle,
  Calendar,
  CheckCircle2,
  Download,
  HardDrive,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { translations } from "../i18n/translations";
import { useVpnStore } from "../store/useVpnStore";

function formatBytes(bytes: number | null): string {
  if (!bytes) return "--";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(iso: string | undefined): string {
  if (!iso) return "--";
  try {
    return new Date(iso).toLocaleDateString();
  } catch {
    return iso.slice(0, 10);
  }
}

export function UpdatesView() {
  const {
    config,
    appReleaseInfo,
    appUpdateProgress,
    appUpdateError,
    isCheckingAppUpdate,
    checkAppUpdate,
    installAppUpdate,
  } = useVpnStore();
  const t = translations[config.language];

  const hasUpdate = Boolean(appReleaseInfo?.hasUpdate);
  const isBusy = isCheckingAppUpdate || appUpdateProgress !== null;

  return (
    <div className="h-full flex flex-col gap-4 pb-1">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">{t.updates.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.updates.subtitle}</p>
        </div>

        <button
          onClick={checkAppUpdate}
          disabled={isBusy}
          className="px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/12 border border-white/12 text-xs font-medium text-slate-100 flex items-center gap-2 transition disabled:opacity-50"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-cyan-400 ${
              isCheckingAppUpdate ? "animate-spin" : ""
            }`}
          />
          <span>{isCheckingAppUpdate ? t.updates.checking : t.updates.checkBtn}</span>
        </button>
      </div>

      {/* Hero Banner Card */}
      <div
        className={`relative overflow-hidden glass-card rounded-3xl p-5 border transition-all ${
          hasUpdate
            ? "border-cyan-400/45 shadow-[0_0_45px_rgba(6,182,212,0.16)]"
            : "border-white/10"
        }`}
      >
        <div
          className="pointer-events-none absolute -top-20 -end-16 w-64 h-64 rounded-full blur-3xl opacity-30"
          style={{
            background: hasUpdate
              ? "radial-gradient(circle, #06b6d4 0%, transparent 70%)"
              : "radial-gradient(circle, #a855f7 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          {/* Left: Orbital Emblem + Version Status */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
              <motion.svg
                viewBox="0 0 100 100"
                className="absolute inset-0 w-full h-full"
                animate={{ rotate: 360 }}
                transition={{
                  duration: isBusy ? 2 : 18,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="46"
                  fill="none"
                  stroke={hasUpdate ? "#22d3ee" : "#a855f7"}
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="18 10 6 10"
                  strokeLinecap="round"
                />
              </motion.svg>

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                  hasUpdate
                    ? "bg-cyan-500/15 border-cyan-400/45 text-cyan-300 shadow-[0_0_24px_rgba(6,182,212,0.3)]"
                    : "bg-purple-500/12 border-purple-400/35 text-purple-300"
                }`}
              >
                {hasUpdate ? (
                  <Sparkles className="w-6 h-6" />
                ) : (
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base font-bold text-slate-100">
                  {hasUpdate ? t.updates.updateAvailable : t.updates.upToDate}
                </span>
                {appReleaseInfo && (
                  <span
                    className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${
                      hasUpdate
                        ? "bg-cyan-500/20 border-cyan-400/40 text-cyan-200"
                        : "bg-emerald-500/12 border-emerald-400/30 text-emerald-300"
                    }`}
                  >
                    {appReleaseInfo.latestVersion}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-300">
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10">
                  {t.updates.currentVersion}: v{appReleaseInfo?.currentVersion ?? "1.0.0"}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-1.5">
                  <HardDrive className="w-3 h-3 text-cyan-400" />
                  <span>{formatBytes(appReleaseInfo?.sizeBytes ?? null)}</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/10 flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 text-purple-400" />
                  <span>{formatDate(appReleaseInfo?.publishedAt)}</span>
                </span>
              </div>
            </div>
          </div>

          {hasUpdate && appReleaseInfo?.downloadUrl && (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={installAppUpdate}
              disabled={appUpdateProgress !== null}
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-cyan-500/30 to-purple-500/30 hover:from-cyan-500/40 hover:to-purple-500/40 border border-cyan-400/55 text-xs font-semibold text-white flex items-center gap-2 shadow-[0_0_28px_rgba(6,182,212,0.3)] transition disabled:opacity-50 shrink-0"
            >
              <Download className="w-4 h-4 text-cyan-200" />
              <span>
                {appUpdateProgress !== null
                  ? `${t.updates.downloading} ${appUpdateProgress}%`
                  : t.updates.installBtn}
              </span>
            </motion.button>
          )}
        </div>

        {appUpdateProgress !== null && (
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-[11px] font-mono text-cyan-300">
              <span>{t.updates.downloading}</span>
              <span>{appUpdateProgress}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/50 border border-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-purple-400 transition-all duration-200 shadow-[0_0_12px_rgba(6,182,212,0.7)]"
                style={{ width: `${appUpdateProgress}%` }}
              />
            </div>
          </div>
        )}

        {hasUpdate && !appReleaseInfo?.downloadUrl && (
          <div className="mt-3 text-xs text-amber-300/90 flex items-center gap-2">
            <ArrowUpCircle className="w-4 h-4 shrink-0" />
            <span>{t.updates.noInstaller}</span>
          </div>
        )}

        {appUpdateError && (
          <div className="mt-3 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-500/12 border border-rose-500/30 text-xs text-rose-300">
            <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
            <span className="truncate" dir="ltr">
              {appUpdateError}
            </span>
          </div>
        )}
      </div>

      {/* Changelog Card */}
      <div className="glass-card rounded-2xl p-4 flex flex-col gap-2.5 flex-1 min-h-0">
        <div className="text-xs font-semibold text-slate-200 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          <span>{t.updates.changelogTitle}</span>
        </div>
        <div
          dir="ltr"
          className="flex-1 min-h-[140px] bg-black/45 border border-white/5 rounded-xl p-4 text-xs font-mono text-slate-300 whitespace-pre-wrap overflow-y-auto leading-relaxed"
        >
          {appReleaseInfo?.changelog?.trim()
            ? appReleaseInfo.changelog
            : t.updates.noChangelog}
        </div>
      </div>
    </div>
  );
}
