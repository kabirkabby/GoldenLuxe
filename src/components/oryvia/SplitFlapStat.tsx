"use client";

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface SplitFlapStatProps {
  value: string;
  label: string;
  size?: "md" | "lg";
  variant?: "on-cream" | "on-dark";
}

const SCRAMBLE_CHARS = "0123456789KV+/.,";

export function SplitFlapStat({
  value,
  label,
  size = "lg",
  variant = "on-cream",
}: SplitFlapStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayed, setDisplayed] = useState(value);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) {
      return;
    }

    let step = 0;
    const totalSteps = 8;
    const interval = setInterval(() => {
      step += 1;
      if (step >= totalSteps) {
        setDisplayed(value);
        clearInterval(interval);
        return;
      }
      const next = value
        .split("")
        .map((char, idx) => {
          if (idx < Math.floor((step / totalSteps) * value.length)) {
            return char;
          }
          if (char === "." || char === "," || char === "/") return char;
          return SCRAMBLE_CHARS[(step * 3 + idx * 5) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setDisplayed(next);
    }, 85);

    return () => clearInterval(interval);
  }, [isInView, value, prefersReducedMotion]);

  const tileClasses =
    variant === "on-dark"
      ? "bg-[#121a16]/55 border border-[#faf8f3]/15 text-[#faf8f3]"
      : "bg-[#1d3a2d] text-[#faf8f3] shadow-sm";

  const fontSizeClass =
    size === "lg"
      ? "text-[34px] sm:text-[48px] lg:text-[56px] min-w-[26px] sm:min-w-[36px] lg:min-w-[42px] h-[44px] sm:h-[60px] lg:h-[68px]"
      : "text-[30px] sm:text-[40px] min-w-[24px] sm:min-w-[32px] h-[40px] sm:h-[52px]";

  const activeDisplay = !isInView || prefersReducedMotion ? value : displayed;

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <div className="flex items-center justify-center gap-1">
        {activeDisplay.split("").map((char, idx) => (
          <span
            key={idx}
            className={`relative inline-flex items-center justify-center rounded-[5px] px-1 font-led leading-none select-none overflow-hidden ${tileClasses} ${fontSizeClass}`}
          >
            <span className="relative z-10">{char}</span>
            {/* Mechanical split-flap horizontal crease */}
            <span
              className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-[#121a16]/55 pointer-events-none z-20"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>

      <div className="mt-3.5 inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
        <span className="w-1.5 h-1.5 rounded-full bg-[#ee6a3c]" />
        <span
          className={
            variant === "on-dark" ? "text-[#faf8f3]/75" : "text-[#666b64]"
          }
        >
          {label}
        </span>
      </div>
    </div>
  );
}
