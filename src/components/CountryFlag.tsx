import { Globe } from "lucide-react";

interface CountryFlagProps {
  code: string | null;
}

export function CountryFlag({ code }: CountryFlagProps) {
  const c = code?.toUpperCase() ?? "";

  if (c === "DE") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="5.33" y="0" fill="#111827" />
        <rect width="24" height="5.33" y="5.33" fill="#dc2626" />
        <rect width="24" height="5.34" y="10.66" fill="#facc15" />
      </svg>
    );
  }
  if (c === "NL") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="5.33" y="0" fill="#ae1c28" />
        <rect width="24" height="5.33" y="5.33" fill="#ffffff" />
        <rect width="24" height="5.34" y="10.66" fill="#21468b" />
      </svg>
    );
  }
  if (c === "FR") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="8" height="16" x="0" fill="#0055a4" />
        <rect width="8" height="16" x="8" fill="#ffffff" />
        <rect width="8" height="16" x="16" fill="#ef4135" />
      </svg>
    );
  }
  if (c === "FI") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="16" fill="#ffffff" />
        <rect width="24" height="4" y="6" fill="#003580" />
        <rect width="4" height="16" x="6" fill="#003580" />
      </svg>
    );
  }
  if (c === "SE") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="16" fill="#006aa7" />
        <rect width="24" height="3.2" y="6.4" fill="#fecc00" />
        <rect width="3.2" height="16" x="7" fill="#fecc00" />
      </svg>
    );
  }
  if (c === "US") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="16" fill="#b22234" />
        <rect width="24" height="2.2" y="2.3" fill="#ffffff" />
        <rect width="24" height="2.2" y="6.9" fill="#ffffff" />
        <rect width="24" height="2.2" y="11.5" fill="#ffffff" />
        <rect width="11" height="9" fill="#3c3b6e" />
      </svg>
    );
  }
  if (c === "GB") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#ffffff" strokeWidth="2.5" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#c8102e" strokeWidth="1.2" />
        <rect width="24" height="4.5" y="5.75" fill="#ffffff" />
        <rect width="4.5" height="16" x="9.75" fill="#ffffff" />
        <rect width="24" height="2.7" y="6.65" fill="#c8102e" />
        <rect width="2.7" height="16" x="10.65" fill="#c8102e" />
      </svg>
    );
  }
  if (c === "TR") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="16" fill="#e30a17" />
        <circle cx="9.5" cy="8" r="3.5" fill="#ffffff" />
        <circle cx="10.5" cy="8" r="2.8" fill="#e30a17" />
      </svg>
    );
  }
  if (c === "IR") {
    return (
      <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[3px] shrink-0 border border-white/15">
        <rect width="24" height="5.33" y="0" fill="#239f40" />
        <rect width="24" height="5.33" y="5.33" fill="#ffffff" />
        <rect width="24" height="5.34" y="10.66" fill="#da0000" />
      </svg>
    );
  }

  return <Globe className="w-4 h-4 text-cyan-400 shrink-0" />;
}
