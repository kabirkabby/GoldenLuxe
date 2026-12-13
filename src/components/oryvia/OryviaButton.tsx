"use client";

import React from "react";
import Link from "next/link";

export function PlaneSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

interface OryviaButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "gold" | "white-gold" | "obsidian" | "glass" | "light";
  className?: string;
  compact?: boolean;
  iconType?: "plane" | "send";
}

export function OryviaButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "obsidian",
  className = "",
  compact = false,
  iconType = "plane",
}: OryviaButtonProps) {
  const outerStyles = {
    gold: "bg-gold-gradient bg-gold-gradient-hover text-[#faf8f3] shadow-sm",
    "white-gold":
      "bg-white hover:bg-[#faf8f3] text-[#8a6533] shadow-md",
    obsidian: "bg-[#171411] hover:bg-[#2a241e] text-[#faf8f3]",
    glass:
      "bg-[#171411]/35 hover:bg-[#171411]/55 backdrop-blur-md border border-[#debf85]/45 text-[#faf8f3]",
    light: "bg-white hover:bg-[#ede3cf] text-[#171411]",
  };

  const dividerStyles = {
    gold: "border-[#faf8f3]/35",
    "white-gold": "border-[#9b7746]/25",
    obsidian: "border-[#debf85]/25",
    glass: "border-[#faf8f3]/30",
    light: "border-[#171411]/15",
  };

  const iconBoxStyles = {
    gold: "bg-[#171411] text-[#debf85]",
    "white-gold": "bg-gold-gradient text-[#faf8f3]",
    obsidian: "bg-gold-gradient text-[#faf8f3]",
    glass: "bg-white text-[#171411]",
    light: "bg-[#171411] text-[#debf85]",
  };

  const content = (
    <span
      className={`group inline-flex items-center justify-between gap-3 rounded-2xl font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] transition-all duration-300 ${
        compact ? "pl-4 pr-1.5 py-1.5" : "pl-5 pr-2 py-2"
      } ${outerStyles[variant]} ${className}`}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span className="flex items-center gap-2.5">
        <span
          className={`h-6 border-l border-dashed ${dividerStyles[variant]}`}
          aria-hidden="true"
        />
        <span
          className={`flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
            compact ? "w-8 h-8" : "w-9 h-9"
          } ${iconBoxStyles[variant]}`}
        >
          {iconType === "send" ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.9}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            >
              <path d="M22 2 11 13" />
              <path d="m22 2-7 20-4-9-9-4Z" />
            </svg>
          ) : (
            <PlaneSvg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          )}
        </span>
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block">
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block cursor-pointer">
      {content}
    </button>
  );
}
