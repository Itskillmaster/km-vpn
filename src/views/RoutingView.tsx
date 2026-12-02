import { useState } from "react";
import { Ban, Plus, Shield, Trash2 } from "lucide-react";
import { translations } from "../i18n/translations";
import { useVpnStore } from "../store/useVpnStore";

export function RoutingView() {
  const { config, updateConfig } = useVpnStore();
  const t = translations[config.language];
  const [bypassInput, setBypassInput] = useState("");
  const [blockInput, setBlockInput] = useState("");

  const addBypassRule = () => {
    const val = bypassInput.trim();
    if (!val) return;
    if (!config.customBypass.includes(val)) {
      updateConfig({ customBypass: [...config.customBypass, val] });
    }
    setBypassInput("");
  };

  const removeBypassRule = (rule: string) => {
    updateConfig({
      customBypass: config.customBypass.filter((r) => r !== rule),
    });
  };

  const addBlockRule = () => {
    const val = blockInput.trim();
    if (!val) return;
    if (!config.customBlock.includes(val)) {
      updateConfig({ customBlock: [...config.customBlock, val] });
    }
    setBlockInput("");
  };

  const removeBlockRule = (rule: string) => {
    updateConfig({
      customBlock: config.customBlock.filter((r) => r !== rule),
    });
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
        <h2 className="text-lg font-semibold text-slate-100">{t.routing.title}</h2>
        <p className="text-xs text-slate-400 mt-0.5">{t.routing.subtitle}</p>
      </div>

      {/* Bypass Iran & Ad-Blocker Toggles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-400/25 flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-cyan-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-100">
                {t.routing.bypassIranTitle}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {t.routing.bypassIranDesc}
              </div>
            </div>
          </div>
          {renderToggle(config.bypassIran, () =>
            updateConfig({ bypassIran: !config.bypassIran })
          )}
        </div>

        <div className="glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-400/25 flex items-center justify-center shrink-0">
              <Ban className="w-4 h-4 text-rose-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-slate-100">
                {t.routing.blockAdsTitle}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {t.routing.blockAdsDesc}
              </div>
            </div>
          </div>
          {renderToggle(config.blockAds, () =>
            updateConfig({ blockAds: !config.blockAds })
          )}
        </div>
      </div>

      {/* Custom Bypass List (Direct) */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="text-sm font-medium text-slate-100">
          {t.routing.customTitle}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={bypassInput}
            onChange={(e) => setBypassInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addBypassRule()}
            placeholder={t.routing.customPlaceholder}
            dir="ltr"
            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400/50"
          />
          <button
            onClick={addBypassRule}
            className="px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-medium text-cyan-200 flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.routing.addBtn}</span>
          </button>
        </div>

        {config.customBypass.length === 0 ? (
          <div className="text-xs text-slate-500 py-2 text-center">
            {t.routing.emptyList}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2" dir="ltr">
            {config.customBypass.map((rule) => (
              <div
                key={rule}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
              >
                <span>{rule}</span>
                <button
                  onClick={() => removeBypassRule(rule)}
                  className="text-slate-400 hover:text-rose-400 transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Custom Block List */}
      <div className="glass-card rounded-2xl p-4 space-y-3">
        <div className="text-sm font-medium text-slate-100">
          {t.routing.customBlockTitle}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={blockInput}
            onChange={(e) => setBlockInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addBlockRule()}
            placeholder={t.routing.customBlockPlaceholder}
            dir="ltr"
            className="flex-1 bg-black/40 border border-white/10 rounded-xl px-3.5 py-2 text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-rose-400/50"
          />
          <button
            onClick={addBlockRule}
            className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-xs font-medium text-rose-200 flex items-center gap-1.5 transition"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t.routing.addBtn}</span>
          </button>
        </div>

        {config.customBlock.length === 0 ? (
          <div className="text-xs text-slate-500 py-2 text-center">
            {t.routing.emptyList}
          </div>
        ) : (
          <div className="flex flex-wrap gap-2" dir="ltr">
            {config.customBlock.map((rule) => (
              <div
                key={rule}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs font-mono text-rose-200"
              >
                <span>{rule}</span>
                <button
                  onClick={() => removeBlockRule(rule)}
                  className="text-rose-300 hover:text-white transition"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
