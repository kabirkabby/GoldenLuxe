"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";

const ROUTE_MILESTONES = [
  { number: "01", label: "QUIET COASTS", left: "18%", top: "46%" },
  { number: "02", label: "MOUNTAIN TRAILS", left: "46%", top: "73%" },
  { number: "03", label: "HIDDEN VILLAGES", left: "78%", top: "30%" },
];

export function WavyRoute() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 88%", "end 45%"],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[1120px] mx-auto h-[190px] sm:h-[220px] mt-10 sm:mt-14 select-none"
    >
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle Background Dashed Track */}
        <path
          d="M 0 150 C 140 150 170 60 300 70 S 470 190 600 150 S 760 40 900 70 S 1100 170 1200 120"
          fill="none"
          stroke="rgba(18, 26, 22, 0.16)"
          strokeWidth="1.5"
          strokeDasharray="3 8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {/* Scroll-Drawn Solid/Darker Route Stroke */}
        <motion.path
          d="M 0 150 C 140 150 170 60 300 70 S 470 190 600 150 S 760 40 900 70 S 1100 170 1200 120"
          fill="none"
          stroke="rgba(18, 26, 22, 0.42)"
          strokeWidth="2.2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength }}
        />
      </svg>

      {/* Milestone Pins & Labels */}
      {ROUTE_MILESTONES.map((pin, idx) => (
        <motion.div
          key={pin.number}
          initial={{ opacity: 0, y: 12, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.15 * idx }}
          style={{ left: pin.left, top: pin.top }}
          className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="px-3 py-1.5 rounded-full bg-[#121a16]/16 backdrop-blur-sm text-[#faf8f3] font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shadow-xs">
            <span className="text-[#121a16]/75 mr-1.5">{pin.number}</span>
            <span className="text-[#121a16]/90">{pin.label}</span>
          </span>
          <span className="w-6 h-6 rounded-full bg-[#ee6a3c] text-[#faf8f3] flex items-center justify-center shadow-sm">
            <MapPin className="w-3.5 h-3.5" />
          </span>
        </motion.div>
      ))}
    </div>
  );
}
