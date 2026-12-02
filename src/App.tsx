import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sidebar } from "./components/Sidebar";
import { TitleBar } from "./components/TitleBar";
import { useVpnStore } from "./store/useVpnStore";
import { DashboardView } from "./views/DashboardView";
import { LogsView } from "./views/LogsView";
import { RoutingView } from "./views/RoutingView";
import { SettingsView } from "./views/SettingsView";
import { UpdatesView } from "./views/UpdatesView";

export default function App() {
  const { activeTab, status, init } = useVpnStore();

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    init().then((fn) => {
      if (cancelled) {
        fn();
      } else {
        cleanup = fn;
      }
    });
    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [init]);

  const ambientGradient =
    status.state === "connected"
      ? "radial-gradient(circle at 54% 26%, rgba(6, 182, 212, 0.2), transparent 56%), radial-gradient(circle at 12% 88%, rgba(56, 189, 248, 0.08), transparent 45%)"
      : status.state === "connecting" || status.state === "disconnecting"
        ? "radial-gradient(circle at 54% 26%, rgba(168, 85, 247, 0.22), transparent 56%), radial-gradient(circle at 85% 85%, rgba(6, 182, 212, 0.08), transparent 45%)"
        : status.state === "error"
          ? "radial-gradient(circle at 54% 26%, rgba(244, 63, 94, 0.16), transparent 56%)"
          : "radial-gradient(circle at 54% 26%, rgba(148, 163, 184, 0.09), transparent 56%)";

  return (
    <div className="h-screen w-screen bg-[#050507] text-slate-100 flex flex-col overflow-hidden relative rounded-xl border border-white/10">
      {/* Subtle Micro-Dot Constellation Grid */}
      <div className="pointer-events-none absolute inset-0 cyber-dot-grid opacity-70" />

      {/* Dynamic Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: ambientGradient }}
      />

      <TitleBar />

      <div className="flex flex-1 min-h-0 relative z-10">
        <Sidebar />

        <main className="flex-1 min-w-0 p-5 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="h-full"
            >
              {activeTab === "dashboard" && <DashboardView />}
              {activeTab === "routing" && <RoutingView />}
              {activeTab === "logs" && <LogsView />}
              {activeTab === "updates" && <UpdatesView />}
              {activeTab === "settings" && <SettingsView />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
