import React from "react";

interface EyebrowPillProps {
  children: React.ReactNode;
  variant?: "sage" | "champagne" | "glass" | "dark";
  className?: string;
}

export function EyebrowPill({
  children,
  variant = "champagne",
  className = "",
}: EyebrowPillProps) {
  const styles = {
    sage: "bg-[#ede3cf] text-[#160d0f] border border-[#614929]/15",
    champagne: "bg-[#ede3cf] text-[#160d0f] border border-[#614929]/15",
    glass:
      "bg-[#160d0f]/40 backdrop-blur-md border border-[#debf85]/30 text-[#faf8f3]",
    dark: "bg-[#faf8f3]/10 border border-[#debf85]/25 text-[#faf8f3]",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] leading-none ${styles[variant]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold-gradient shrink-0" />
      <span>{children}</span>
    </span>
  );
}
