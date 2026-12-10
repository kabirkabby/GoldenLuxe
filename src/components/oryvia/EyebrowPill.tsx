import React from "react";

interface EyebrowPillProps {
  children: React.ReactNode;
  variant?: "sage" | "glass" | "dark";
  className?: string;
}

export function EyebrowPill({
  children,
  variant = "sage",
  className = "",
}: EyebrowPillProps) {
  const styles = {
    sage: "bg-[#cdd7c2] text-[#121a16]",
    glass:
      "bg-[#121a16]/35 backdrop-blur-md border border-[#faf8f3]/20 text-[#faf8f3]",
    dark: "bg-[#faf8f3]/10 border border-[#faf8f3]/15 text-[#faf8f3]",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono text-[11px] sm:text-xs font-medium uppercase tracking-[0.08em] leading-none ${styles[variant]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#ee6a3c] shrink-0" />
      <span>{children}</span>
    </span>
  );
}
