<div align="center">

<img src="src/assets/km-logo.png" alt="KM VPN Logo" width="118" height="118" />

# KM VPN

**Next-Generation Anti-Sanction & Anti-Censorship Desktop VPN for Windows**

*Built with Tauri v2, Rust, React 18, TypeScript & Tailwind CSS — Powered by Aether Core*

[![Platform](https://img.shields.io/badge/Platform-Windows%2010%2F11%20(x64)-0ea5e9?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/Itskillmaster/km-vpn-desktop/releases)
[![Tauri](https://img.shields.io/badge/Tauri-v2-24C8DB?style=for-the-badge&logo=tauri&logoColor=white)](https://tauri.app/)
[![Rust](https://img.shields.io/badge/Backend-Rust-dea584?style=for-the-badge&logo=rust&logoColor=black)](https://www.rust-lang.org/)
[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20TS-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Protocols](https://img.shields.io/badge/Protocols-15%20Transports-a855f7?style=for-the-badge)](#supported-protocols)

[Overview](#overview) • [Anti-Sanction Hybrid](#anti-sanction-hybrid-architecture) • [15 Protocols](#supported-protocols) • [Features](#key-features) • [Build & Setup](#development--build) • [راهنمای فارسی](#معرفی-به-زبان-فارسی)

</div>

---

## Overview

**KM VPN** is a dark neon glassmorphic Windows desktop VPN client engineered specifically to overcome strict DPI filtering **and** IP-based geo-sanctions at the same time.

Plain Cloudflare WARP / MASQUE tunnels are fast, but often hand out IP addresses flagged as domestic (`IR`) in GeoIP databases — causing AI tools, developer platforms, streaming apps, and gaming stores to remain blocked even while connected. Pure SSH/onion tunnels fix geolocation, but sacrifice download speed.

**KM VPN solves both with `Anti-Sanction Hybrid`:** combining an in-process Rust **PAC routing engine** (`127.0.0.1:1829/proxy.pac`) with dual concurrent tunnels so you get **100% foreign IP geolocation on sanctioned services** and **full-speed MASQUE H2** everywhere else.

---

## Anti-Sanction Hybrid Architecture

```mermaid
flowchart LR
    App["Windows Apps & Browsers"] --> PAC["KM VPN PAC Router\n127.0.0.1:1829/proxy.pac"]
    PAC -->|".ir, LAN & Custom Bypass"| Direct["DIRECT (Local ISP)"]
    PAC -->|"Sanctioned Services & IP Checkers\n(OpenAI, Claude, Gemini, GitHub, Docker, Spotify, Steam...)"| Foreign["Foreign Exit Tunnel\nPsiphon over MASQUE :1821\nNon-IR GeoIP"]
    PAC -->|"General High-Speed Traffic\n(Video, Social, Web, Downloads)"| Fast["MASQUE H2 Core\nCloudflare Edge :1823\nLow Ping & Max Speed"]
```

### Smart Connection Modes

- **Auto (Smart Connect):**
  1. Always tries **Anti-Sanction Hybrid** first (reusing the cached clean endpoint when available for rapid reconnect).
  2. If the ISP blocks the primary transport, automatically cascades through **all 15 available transports** until a healthy tunnel verifies via `cp.cloudflare.com/generate_204`.
- **Manual Protocol Lock:**
  - Selecting any specific transport from the Dashboard locks connection strictly to **that exact protocol** (cached endpoint retry + full fresh-scan timeout budget) without silently switching back to the default.

---

## Supported Protocols

| Protocol | Engine / Stack | Speed | Location Bypass | Best For |
| :--- | :--- | :---: | :---: | :--- |
| **Anti-Sanction Hybrid** | MASQUE H2 (`:1823`) + Psiphon (`:1821`) via Smart PAC (`:1829`) | High | Automatic Split | Everyday use, AI tools + max streaming speed |
| **MASQUE + Psiphon** | Psiphon tunneled inside MASQUE H2 | Medium | Full Foreign IP | Full-tunnel foreign IP across all apps |
| **WARP in Psiphon** | Reverse WARP over Psiphon | Medium | Full Foreign IP | Strict carrier networks |
| **Psiphon CDN** | CDN-fronted Psiphon | Medium | Full Foreign IP | Heavily throttled DPI networks |
| **Psiphon** | Standalone `psiphon-tunnel-core` | Medium | Full Foreign IP | Direct foreign exit fallback |
| **MASQUE H2** | Cloudflare MASQUE over HTTP/2 (`--h2`) | Ultra | CF Edge | Maximum throughput & lowest latency |
| **MASQUE H2 + Fragment** | MASQUE H2 + TLS ClientHello Fragmentation (`8-16`) | High | CF Edge | SNI/TLS DPI bypass |
| **MASQUE H2 + ECH** | MASQUE H2 + Encrypted ClientHello (`auto` DoH) | High | CF Edge | Encrypted handshake evasion |
| **MASQUE H3** | Cloudflare MASQUE over HTTP/3 QUIC | Ultra | CF Edge | Networks with open UDP |
| **MASQUE-in-MASQUE H2** | Double-encapsulated MASQUE (`--mim --h2`) | High | Multi-Hop | Deep packet inspection evasion |
| **WireGuard GFW** | Noize-obfuscated WireGuard (`--wg`) | Ultra | CF Edge | Low-overhead gaming & downloads |
| **Gool (WG in MASQUE)** | WireGuard inside MASQUE H2 (`--gool --h2`) | High | Double-Hop | Censorship-resistant WARP |
| **Double-Hop WARP** | Classic dual-hop Gool (`--gool-classic`) | Medium | Double-Hop | Legacy fallback |
| **Tor Chain** | WARP chained into Tor (`:1820` / `:1821`) | Low | Full Foreign IP | Maximum anonymity & strict sanctions |
| **Tor Bridges (obfs4)** | WARP + Tor with `lyrebird` obfs4 bridges | Low | Full Foreign IP | Total network lockouts |

---

## Key Features

- **Dual Tunnel Engines:**
  - **System Proxy Mode** — Zero-admin setup with automatic PAC switching (`AutoConfigURL`) and clean registry restoration on disconnect/exit.
  - **Full TUN Mode** — System-wide virtual NIC (`KMVpnTUN` via `tun2socks` + `wintun.dll`), automatic UAC elevation prompt, static Cloudflare/LAN/Windows/Iran CIDR route bypass (`metric 1`), plus a **built-in DoH DNS Proxy (`127.0.0.1:53`)** forwarding DNS over TCP/HTTPS (`443`) so TCP-only tunnels work cleanly in TUN mode.
- **ISP Smart Profiles & DPI Controls:**
  - Optimized presets for `Auto`, `MCI (همراه اول)`, `Irancell (ایرانسل)`, and `Fixed / ADSL / Fiber`.
  - Configurable Scan Mode (`Turbo`, `Balanced`, `Deep`), Noize Obfuscation profiles, TLS Fragmentation, ECH, and Custom DoH Resolvers (`1.1.1.1`, `8.8.8.8`, `9.9.9.9`).
- **Live Telemetry & Native Notifications:**
  - Real-time download/upload throughput sparklines, live proxy ping, exit IP & country flag lookup (`ip-api.com`), and Windows WinRT native toast notifications on connect (with country & IP) and disconnect.
- **Process Safety & Watchdog:**
  - Windows `JobObject` (`JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE`) ensures child processes (`aether.exe`, `tun2socks.exe`, `psiphon-tunnel-core.exe`) are never left orphaned, backed by an automatic crash-recovery watchdog.
- **Built-in Core & App Updaters:**
  - One-click **Aether Core** updates from `CluvexStudio/Aether` (writable `%LOCALAPPDATA%\KMVPN\binaries` override when installed in `Program Files`) and signed release installer checks from `Itskillmaster/km-vpn-desktop`.
- **Bilingual UI (Persian RTL & English LTR):**
  - Clean single-column Dark Neon Glassmorphism interface with bundled `Estedad`, `Plus Jakarta Sans`, and `JetBrains Mono` fonts.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Desktop Shell** | Tauri v2 (`src-tauri`) |
| **Backend Core** | Rust (Tokio, Reqwest, Win32 APIs via `windows` crate, `winreg`) |
| **Frontend UI** | React 18, TypeScript, Tailwind CSS, Framer Motion, Zustand, Lucide Icons |
| **Tunnel Binaries** | `aether.exe` (v2.4.0), `tun2socks.exe`, `wintun.dll`, `psiphon-tunnel-core.exe`, `lyrebird.exe` |
| **Installer** | NSIS (`LZMA` solid compression) |

---

## Development & Build

### Prerequisites

- **Windows 10 / 11 (x64)**
- **Node.js 18+** & **Rust toolchain** (`rustup`, MSVC Build Tools)
- Core binaries placed in `src-tauri/binaries/` (see [src-tauri/binaries/README.md](src-tauri/binaries/README.md))

### Run in Development Mode

```bash
npm install
npm run dev
```

*(In PowerShell with restricted execution policy, use `npm.cmd run dev`.)*

### Build Final Lightweight Installer (`dist/`)

```bash
npm run build
```

Running `npm run build` executes [scripts/build-release.mjs](scripts/build-release.mjs), which:
1. Builds the production React/TypeScript frontend into `dist/` (`npm run build:web`)
2. Compiles the size-optimized Rust release binary (`opt-level = "z"`, LTO, stripped symbols)
3. Packages all bundled `binaries/` & `pt/` plugins with **LZMA** NSIS compression
4. Copies the ready-to-distribute installer directly into `dist/KM-VPN-<version>-setup.exe` (~23 MB)

---

<div dir="rtl">

## معرفی به زبان فارسی

**KM VPN** یک کلاینت ویندوزی مدرن با طراحی Dark Neon Glassmorphism است که هم برای عبور از فیلترینگ شدید و هم برای **دور زدن تحریم‌های آی‌پی (ChatGPT، Claude، Gemini، GitHub، Docker، Spotify، Steam و...)** طراحی شده است.

### ویژگی‌های کلیدی

- **پروتکل هوشمند Anti-Sanction Hybrid:** ترافیک سرویس‌های تحریمی و سایت‌های تشخیص IP به‌صورت خودکار از تانل خارجی (`Psiphon` روی پورت `1821`) عبور می‌کند تا همیشه آی‌پی غیرایرانی داشته باشید، و هم‌زمان ترافیک روزمره، دانلود و استریم با نهایت سرعت از `MASQUE H2` (پورت `1823`) عبور می‌کند؛ دامنه‌های `.ir` و شبکه داخلی هم مستقیم (`DIRECT`) باز می‌شوند.
- **پشتیبانی از ۱۵ پروتکل پیشرفته:** شامل `Hybrid`، `MASQUE H2/H3`، `Fragment`، `ECH`، `MIM`، `WireGuard`، `Gool`، خانواده‌های `Psiphon` و `Tor Chain / Bridges`.
- **اتصال هوشمند و انتخاب دستی دقیق:** در حالت **Auto** ابتدا با `Anti-Sanction Hybrid` متصل می‌شود و در صورت مسدودبودن، تمام ۱۵ پروتکل را تست می‌کند؛ در صورت انتخاب دستی هر پروتکل، اتصال دقیقاً با همان پروتکل انتخاب‌شده انجام می‌شود.
- **حالت TUN کامل + پراکسی سیستم:** پشتیبانی از کارت شبکه مجازی `KMVpnTUN` همراه با پراکسی داخلی DNS روی پورت `53` و بایپس خودکار رنج IPهای ایران و شبکه داخلی.
- **اعلان ویندوزی، آپدیت خودکار هسته/برنامه و دو‌زبانه‌بودن کامل (فارسی و انگلیسی).**

</div>
