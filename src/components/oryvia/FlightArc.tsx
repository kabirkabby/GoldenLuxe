"use client";

import React from "react";
import { motion } from "framer-motion";
import { PlaneSvg } from "./OryviaButton";

interface FlightArcProps {
  fromLabel?: string;
  toLabel?: string;
  className?: string;
}

export function FlightArc({
  fromLabel = "LIS",
  toLabel = "KYO",
  className = "",
}: FlightArcProps) {
  return (
    <div className={`relative w-full max-w-[440px] h-[160px] select-none ${className}`}>
      <svg
        viewBox="0 0 440 160"
        fill="none"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Dashed Curved Flight Path */}
        <motion.path
          d="M 48 112 Q 220 26 392 104"
          stroke="rgba(250, 248, 243, 0.45)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
      </svg>

      {/* Origin Dot */}
      <div className="absolute left-[9%] top-[64%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#faf8f3]/40" />
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#faf8f3]/35 border border-[#faf8f3]/60 items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#faf8f3]" />
          </span>
        </span>
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#faf8f3]/90">
          {fromLabel}
        </span>
      </div>

      {/* Destination Dot */}
      <div className="absolute left-[89%] top-[60%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
        <span className="relative flex h-5 w-5 items-center justify-center">
          <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#faf8f3]/35 border border-[#faf8f3]/60 items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#faf8f3]" />
          </span>
        </span>
        <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#faf8f3]/90">
          {toLabel}
        </span>
      </div>

      {/* Animated Plane Pin Traveling Gently Along the Arc */}
      <motion.div
        className="absolute w-8 h-8 rounded-full bg-[#ee6a3c] text-[#faf8f3] flex items-center justify-center shadow-[0_6px_16px_rgba(238,106,60,0.45)] -translate-x-1/2 -translate-y-1/2"
        initial={{ left: "16%", top: "55%", rotate: -14 }}
        animate={{
          left: ["16%", "46%", "76%", "16%"],
          top: ["55%", "32%", "48%", "55%"],
          rotate: [-14, 4, 18, -14],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <PlaneSvg className="w-4 h-4" />
      </motion.div>
    </div>
  );
}
