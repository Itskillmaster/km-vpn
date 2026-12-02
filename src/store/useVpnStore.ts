import { create } from "zustand";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import type {
  AppConfig,
  AppReleaseInfo,
  BinaryStatus,
  CoreReleaseInfo,
  LogEntry,
  NavTab,
  StatusPayload,
  TelemetryPayload,
} from "../types/vpn";

interface VpnStore {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;

  status: StatusPayload;
  telemetry: TelemetryPayload;
  dlHistory: number[];
  ulHistory: number[];
  logs: LogEntry[];
  config: AppConfig;
  binaryStatus: BinaryStatus | null;
  releaseInfo: CoreReleaseInfo | null;
  updateProgress: number | null;
  isCheckingUpdate: boolean;
  appReleaseInfo: AppReleaseInfo | null;
  appUpdateProgress: number | null;
  appUpdateError: string | null;
  isCheckingAppUpdate: boolean;

  init: () => Promise<() => void>;
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  toggleConnection: () => Promise<void>;
  updateConfig: (partial: Partial<AppConfig>) => Promise<void>;
  toggleAutostart: (enabled: boolean) => Promise<void>;
  elevateSelf: () => Promise<void>;
  clearLogs: () => void;
  checkCoreUpdate: () => Promise<void>;
  downloadCoreUpdate: () => Promise<void>;
  checkAppUpdate: () => Promise<void>;
  installAppUpdate: () => Promise<void>;
  refreshDiagnostics: () => Promise<void>;
  refreshBinaryStatus: () => Promise<void>;
  resetConnectionCache: () => Promise<void>;
}

const DEFAULT_CONFIG: AppConfig = {
  ispProfile: "auto",
  tunnelMode: "system_proxy",
  bypassIran: true,
  customBypass: ["*.ir", "shaparak.ir", "bankmellat.ir", "bmi.ir"],
  blockAds: true,
  customBlock: ["doubleclick.net", "googlesyndication.com", "adservice.google.com"],
  cleanIpChain: false,
  foreignExit: true,
  preferredProtocol: "auto",
  preferredCountry: "auto",
  enableFragment: false,
  enableEch: false,
  scanMode: "turbo",
  noizeProfile: "auto",
  customDns: "1.1.1.1,1.0.0.1",
  autoReconnect: true,
  autoConnect: false,
  startWithWindows: false,
  language: "fa",
};

const MAX_HISTORY = 28;
const MAX_LOGS = 500;

export const useVpnStore = create<VpnStore>((set, get) => ({
  activeTab: "dashboard",
  setActiveTab: (tab) => set({ activeTab: tab }),

  status: {
    state: "disconnected",
    protocol: "none",
    error: null,
    connectedSince: null,
    isAdmin: false,
    socksPort: 1819,
    exitIp: null,
    exitCountry: null,
    exitCountryCode: null,
  },

  telemetry: {
    downloadBps: 0,
    uploadBps: 0,
    totalDownloadBytes: 0,
    totalUploadBytes: 0,
    pingMs: null,
    uptimeSecs: 0,
    protocol: "none",
  },

  dlHistory: Array(MAX_HISTORY).fill(0),
  ulHistory: Array(MAX_HISTORY).fill(0),
  logs: [],
  config: DEFAULT_CONFIG,
  binaryStatus: null,
  releaseInfo: null,
  updateProgress: null,
  isCheckingUpdate: false,
  appReleaseInfo: null,
  appUpdateProgress: null,
  appUpdateError: null,
  isCheckingAppUpdate: false,

  init: async () => {
    try {
      const [cfg, status, binStatus, autostart] = await Promise.all([
        invoke<AppConfig>("get_config"),
        invoke<StatusPayload>("get_status"),
        invoke<BinaryStatus>("get_binary_status"),
        invoke<boolean>("get_autostart"),
      ]);

      const mergedCfg = { ...cfg, startWithWindows: autostart };
      document.documentElement.lang = mergedCfg.language;
      document.documentElement.dir = mergedCfg.language === "fa" ? "rtl" : "ltr";

      set({
        config: mergedCfg,
        status,
        binaryStatus: binStatus,
      });
    } catch (err) {
      console.error("Failed to initialize state:", err);
    }

    const unlistenStatus = await listen<StatusPayload>("vpn-status", (e) => {
      const next = e.payload;
      set((s) => ({
        status: next,
        telemetry:
          next.state === "disconnected"
            ? {
                downloadBps: 0,
                uploadBps: 0,
                totalDownloadBytes: 0,
                totalUploadBytes: 0,
                pingMs: null,
                uptimeSecs: 0,
                protocol: "none",
              }
            : s.telemetry,
        dlHistory: next.state === "disconnected" ? Array(MAX_HISTORY).fill(0) : s.dlHistory,
        ulHistory: next.state === "disconnected" ? Array(MAX_HISTORY).fill(0) : s.ulHistory,
      }));
    });

    const unlistenTelemetry = await listen<TelemetryPayload>("telemetry-update", (e) => {
      const t = e.payload;
      set((s) => ({
        telemetry: t,
        dlHistory: [...s.dlHistory.slice(1), t.downloadBps],
        ulHistory: [...s.ulHistory.slice(1), t.uploadBps],
      }));
    });

    const unlistenLog = await listen<LogEntry>("aether-log", (e) => {
      set((s) => ({
        logs: [...s.logs.slice(-(MAX_LOGS - 1)), e.payload],
      }));
    });

    const unlistenProgress = await listen<number>("core-update-progress", (e) => {
      set({ updateProgress: e.payload });
    });

    const unlistenAppProgress = await listen<number>("app-update-progress", (e) => {
      set({ appUpdateProgress: e.payload });
    });

    // Silent background check for VPN app updates on startup
    get().checkAppUpdate().catch(() => {});

    return () => {
      unlistenStatus();
      unlistenTelemetry();
      unlistenLog();
      unlistenProgress();
      unlistenAppProgress();
    };
  },

  connect: async () => {
    const { config } = get();
    try {
      const status = await invoke<StatusPayload>("connect_vpn", { config });
      set({ status });
    } catch (err) {
      const msg = String(err);
      if (msg.toLowerCase().includes("cancelled")) return;
      set((s) => ({
        status: { ...s.status, state: "error", error: msg },
      }));
    }
  },

  disconnect: async () => {
    try {
      const status = await invoke<StatusPayload>("disconnect_vpn");
      set({ status });
    } catch (err) {
      console.error("Disconnect failed:", err);
    }
  },

  toggleConnection: async () => {
    const { status, connect, disconnect } = get();
    if (status.state === "connected" || status.state === "connecting") {
      await disconnect();
    } else {
      await connect();
    }
  },

  updateConfig: async (partial) => {
    const next = { ...get().config, ...partial };
    if (partial.language) {
      document.documentElement.lang = partial.language;
      document.documentElement.dir = partial.language === "fa" ? "rtl" : "ltr";
    }
    set({ config: next });
    try {
      await invoke("save_config", { config: next });
    } catch (err) {
      console.error("Failed to save config:", err);
    }
  },

  toggleAutostart: async (enabled) => {
    try {
      await invoke("set_autostart", { enabled });
      await get().updateConfig({ startWithWindows: enabled });
    } catch (err) {
      console.error("Autostart error:", err);
    }
  },

  elevateSelf: async () => {
    try {
      await invoke("elevate_self");
    } catch (err) {
      set((s) => ({
        status: { ...s.status, error: String(err) },
      }));
    }
  },

  clearLogs: () => set({ logs: [] }),

  checkCoreUpdate: async () => {
    set({ isCheckingUpdate: true });
    try {
      const info = await invoke<CoreReleaseInfo>("check_core_update");
      set({ releaseInfo: info });
    } catch (err) {
      console.error("Check update failed:", err);
    } finally {
      set({ isCheckingUpdate: false });
    }
  },

  downloadCoreUpdate: async () => {
    const info = get().releaseInfo;
    if (!info?.downloadUrl) return;
    set({ updateProgress: 0 });
    try {
      await invoke("download_core_update", { downloadUrl: info.downloadUrl });
      await get().refreshBinaryStatus();
      set((s) => ({
        releaseInfo: s.releaseInfo ? { ...s.releaseInfo, localExists: true } : null,
      }));
    } catch (err) {
      console.error("Download update failed:", err);
    } finally {
      set({ updateProgress: null });
    }
  },

  checkAppUpdate: async () => {
    set({ isCheckingAppUpdate: true, appUpdateError: null });
    try {
      const info = await invoke<AppReleaseInfo>("check_app_update");
      set({ appReleaseInfo: info });
    } catch (err) {
      set({ appUpdateError: String(err) });
    } finally {
      set({ isCheckingAppUpdate: false });
    }
  },

  installAppUpdate: async () => {
    const info = get().appReleaseInfo;
    if (!info?.downloadUrl) return;
    set({ appUpdateProgress: 0, appUpdateError: null });
    try {
      await invoke("install_app_update", {
        downloadUrl: info.downloadUrl,
        assetName: info.assetName,
      });
    } catch (err) {
      set({ appUpdateError: String(err), appUpdateProgress: null });
    }
  },

  refreshDiagnostics: async () => {
    try {
      const status = await invoke<StatusPayload>("refresh_diagnostics");
      set({ status });
    } catch (err) {
      console.error("Diagnostics refresh failed:", err);
    }
  },

  refreshBinaryStatus: async () => {
    try {
      const binaryStatus = await invoke<BinaryStatus>("get_binary_status");
      set({ binaryStatus });
    } catch (err) {
      console.error("Binary status check failed:", err);
    }
  },

  resetConnectionCache: async () => {
    try {
      await invoke("reset_connection_cache");
    } catch (err) {
      console.error("Reset cache failed:", err);
    }
  },
}));
