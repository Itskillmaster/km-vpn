import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, Search, Trash2 } from "lucide-react";
import { translations } from "../i18n/translations";
import { useVpnStore } from "../store/useVpnStore";

export function LogsView() {
  const { logs, clearLogs, config } = useVpnStore();
  const t = translations[config.language];
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState<"all" | "info" | "warn" | "error">("all");
  const [autoScroll, setAutoScroll] = useState(true);
  const [copied, setCopied] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return logs.filter((l) => {
      if (levelFilter !== "all" && l.level !== levelFilter) return false;
      if (!q) return true;
      return (
        l.message.toLowerCase().includes(q) ||
        l.source.toLowerCase().includes(q) ||
        l.level.toLowerCase().includes(q)
      );
    });
  }, [logs, search, levelFilter]);

  useEffect(() => {
    if (autoScroll && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [filtered, autoScroll]);

  const copyAll = async () => {
    const text = filtered
      .map((l) => `[${l.timestamp}] [${l.level.toUpperCase()}] [${l.source}] ${l.message}`)
      .join("\n");
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const levelColor = (lvl: string) => {
    switch (lvl) {
      case "error":
        return "text-rose-400";
      case "warn":
        return "text-amber-300";
      case "debug":
        return "text-purple-300";
      default:
        return "text-cyan-300";
    }
  };

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-slate-100">{t.logs.title}</h2>
          <p className="text-xs text-slate-400 mt-0.5">{t.logs.subtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setAutoScroll((v) => !v)}
            className={`px-3 py-1.5 rounded-xl border text-xs transition ${
              autoScroll
                ? "bg-cyan-500/15 border-cyan-400/35 text-cyan-200"
                : "bg-white/[0.04] border-white/10 text-slate-400"
            }`}
          >
            {t.logs.autoScroll}
          </button>

          <button
            onClick={copyAll}
            className="px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-slate-200 flex items-center gap-1.5 transition"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-cyan-400" />
            )}
            <span>{copied ? t.logs.copied : t.logs.copyBtn}</span>
          </button>

          <button
            onClick={clearLogs}
            className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-xs text-rose-300 flex items-center gap-1.5 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.logs.clearBtn}</span>
          </button>
        </div>
      </div>

      {/* Search + Severity Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-500 absolute top-2.5 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.logs.searchPlaceholder}
            className="w-full bg-black/40 border border-white/10 rounded-xl ps-9 pe-3.5 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50"
          />
        </div>

        <div className="flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-xl p-1">
          {(["all", "info", "warn", "error"] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setLevelFilter(lvl)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono uppercase transition ${
                levelFilter === lvl
                  ? "bg-cyan-500/20 text-cyan-200 border border-cyan-400/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {lvl === "all" ? t.logs.allLevels : lvl}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={listRef}
        dir="ltr"
        className="flex-1 min-h-0 glass-card rounded-2xl p-3.5 overflow-y-auto font-mono text-[11px] leading-relaxed space-y-1 bg-black/50"
      >
        {filtered.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500">
            {t.logs.empty}
          </div>
        ) : (
          filtered.map((entry) => (
            <div key={entry.id} className="flex gap-2 break-all">
              <span className="text-slate-500 shrink-0">{entry.timestamp}</span>
              <span className={`uppercase shrink-0 w-12 ${levelColor(entry.level)}`}>
                {entry.level}
              </span>
              <span className="text-slate-400 shrink-0">[{entry.source}]</span>
              <span className="text-slate-200">{entry.message}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
