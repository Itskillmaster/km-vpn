import { Activity, ArrowUpCircle, Cpu, LayoutDashboard, Settings, Split } from "lucide-react";
import { motion } from "framer-motion";
import { useVpnStore } from "../store/useVpnStore";
import { translations } from "../i18n/translations";
import type { NavTab } from "../types/vpn";

export function Sidebar() {
  const { activeTab, setActiveTab, config, binaryStatus, status, appReleaseInfo } = useVpnStore();
  const t = translations[config.language];

  const items: { id: NavTab; label: string; icon: typeof LayoutDashboard; badge?: boolean }[] = [
    { id: "dashboard", label: t.nav.dashboard, icon: LayoutDashboard },
    { id: "routing", label: t.nav.routing, icon: Split },
    { id: "logs", label: t.nav.logs, icon: Activity },
    { id: "updates", label: t.nav.updates, icon: ArrowUpCircle, badge: Boolean(appReleaseInfo?.hasUpdate) },
    { id: "settings", label: t.nav.settings, icon: Settings },
  ];

  return (
    <aside className="w-56 shrink-0 border-e border-white/10 bg-white/[0.02] p-3 flex flex-col justify-between">
      <nav className="space-y-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                isActive
                  ? "text-cyan-300"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-xl bg-cyan-500/12 border border-cyan-400/25 shadow-[0_0_20px_rgba(6,182,212,0.12)]"
                />
              )}
              <Icon className="w-4 h-4 relative z-10 shrink-0" />
              <span className="relative z-10 flex-1 text-start">{item.label}</span>
              {item.badge && (
                <span className="relative z-10 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4] animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="space-y-2 pt-3 border-t border-white/10">
        <div className="glass-card rounded-xl p-3 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Aether Core</span>
            </span>
            <span
              className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                binaryStatus?.aetherExists
                  ? "bg-cyan-500/15 text-cyan-300"
                  : "bg-rose-500/15 text-rose-300"
              }`}
            >
              {binaryStatus?.aetherExists ? "READY" : "MISSING"}
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>{t.telemetry.port}</span>
            <span className="font-mono text-slate-200">
              127.0.0.1:{status.socksPort}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
