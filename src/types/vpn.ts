export type IspProfile = "auto" | "mci" | "irancell" | "fixed";
export type TunnelMode = "system_proxy" | "tun";
export type ConnectionState =
  | "disconnected"
  | "connecting"
  | "connected"
  | "disconnecting"
  | "error";
export type ActiveProtocol =
  | "none"
  | "masque_h3"
  | "masque_h2"
  | "masque_h2_fragment"
  | "masque_h2_ech"
  | "mim_h2"
  | "wire_guard"
  | "gool"
  | "gool_masque"
  | "psiphon"
  | "psiphon_cdn"
  | "masque_psiphon"
  | "psiphon_warp"
  | "hybrid_sanction"
  | "tor_chain"
  | "tor_bridges";
export type NavTab = "dashboard" | "routing" | "logs" | "updates" | "settings";

export interface AppConfig {
  ispProfile: IspProfile;
  tunnelMode: TunnelMode;
  bypassIran: boolean;
  customBypass: string[];
  blockAds: boolean;
  customBlock: string[];
  cleanIpChain: boolean;
  foreignExit: boolean;
  preferredProtocol: string;
  preferredCountry: string;
  enableFragment: boolean;
  enableEch: boolean;
  scanMode: string;
  noizeProfile: string;
  customDns: string;
  autoReconnect: boolean;
  autoConnect: boolean;
  startWithWindows: boolean;
  language: "fa" | "en";
}

export interface StatusPayload {
  state: ConnectionState;
  protocol: ActiveProtocol;
  error: string | null;
  connectedSince: number | null;
  isAdmin: boolean;
  socksPort: number;
  exitIp: string | null;
  exitCountry: string | null;
  exitCountryCode: string | null;
}

export interface TelemetryPayload {
  downloadBps: number;
  uploadBps: number;
  totalDownloadBytes: number;
  totalUploadBytes: number;
  pingMs: number | null;
  uptimeSecs: number;
  protocol: ActiveProtocol;
}

export interface LogEntry {
  id: number;
  timestamp: string;
  level: "info" | "warn" | "error" | "debug" | string;
  source: string;
  message: string;
}

export interface CoreReleaseInfo {
  tagName: string;
  name: string;
  publishedAt: string;
  downloadUrl: string | null;
  assetName: string | null;
  sizeBytes: number | null;
  localExists: boolean;
}

export interface AppReleaseInfo {
  currentVersion: string;
  latestVersion: string;
  hasUpdate: boolean;
  releaseName: string;
  changelog: string;
  publishedAt: string;
  downloadUrl: string | null;
  assetName: string | null;
  sizeBytes: number | null;
  repo: string;
}

export interface BinaryStatus {
  aetherExists: boolean;
  tun2socksExists: boolean;
  wintunExists: boolean;
  binariesDir: string;
}
