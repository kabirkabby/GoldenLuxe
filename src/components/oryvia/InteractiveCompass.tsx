"use client";

import React, { useEffect } from "react";
import { motion, useSpring } from "framer-motion";

interface InteractiveCompassProps {
  angle?: number;
  className?: string;
}

export function InteractiveCompass({
  angle = 12,
  className = "",
}: InteractiveCompassProps) {
  const springAngle = useSpring(angle, {
    stiffness: 90,
    damping: 16,
    mass: 0.9,
  });

  useEffect(() => {
    springAngle.set(angle);
  }, [angle, springAngle]);

  const ticks = Array.from({ length: 60 }, (_, i) => i * 6);

  return (
    <div
      className={`relative w-[240px] h-[240px] sm:w-[270px] sm:h-[270px] select-none ${className}`}
    >
      <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="goldCompassNeedle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#614929" />
            <stop offset="50%" stopColor="#9b7746" />
            <stop offset="100%" stopColor="#debf85" />
          </linearGradient>
        </defs>

        {/* Outer Subtle Circle */}
        <circle
          cx="120"
          cy="120"
          r="112"
          fill="rgba(255, 255, 255, 0.55)"
          stroke="rgba(97, 73, 41, 0.2)"
          strokeWidth="1"
        />

        {/* Tick Marks */}
        {ticks.map((deg) => {
          const isMajor = deg % 90 === 0;
          const isMid = deg % 30 === 0 && !isMajor;
          const rOuter = 107;
          const rInner = isMajor ? 94 : isMid ? 99 : 103;
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = Number((120 + rInner * Math.cos(rad)).toFixed(2));
          const y1 = Number((120 + rInner * Math.sin(rad)).toFixed(2));
          const x2 = Number((120 + rOuter * Math.cos(rad)).toFixed(2));
          const y2 = Number((120 + rOuter * Math.sin(rad)).toFixed(2));

          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={
                isMajor
                  ? "rgba(97, 73, 41, 0.85)"
                  : isMid
                    ? "rgba(97, 73, 41, 0.4)"
                    : "rgba(23, 20, 17, 0.14)"
              }
              strokeWidth={isMajor ? 1.5 : 1}
              strokeLinecap="round"
            />
          );
        })}

        {/* Crosshair Lines */}
        <line
          x1="36"
          y1="120"
          x2="204"
          y2="120"
          stroke="rgba(22, 13, 15, 0.08)"
          strokeWidth="1"
        />
        <line
          x1="120"
          y1="36"
          x2="120"
          y2="204"
          stroke="rgba(22, 13, 15, 0.08)"
          strokeWidth="1"
        />

        {/* Cardinal Letters */}
        <text
          x="120"
          y="33"
          textAnchor="middle"
          fill="#9b7746"
          fontSize="11"
          fontWeight="700"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          N
        </text>
        <text
          x="209"
          y="124"
          textAnchor="middle"
          fill="#160d0f"
          fontSize="11"
          fontWeight="500"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          E
        </text>
        <text
          x="120"
          y="214"
          textAnchor="middle"
          fill="#160d0f"
          fontSize="11"
          fontWeight="500"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          S
        </text>
        <text
          x="31"
          y="124"
          textAnchor="middle"
          fill="#160d0f"
          fontSize="11"
          fontWeight="500"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          W
        </text>
      </svg>

      {/* Animated Rotating Needle */}
      <motion.svg
        viewBox="0 0 240 240"
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ rotate: springAngle }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="goldNeedleFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#614929" />
            <stop offset="50%" stopColor="#9b7746" />
            <stop offset="100%" stopColor="#debf85" />
          </linearGradient>
        </defs>
        <polygon points="120,115 170,120 120,125" fill="rgba(22, 13, 15, 0.08)" />
        <polygon points="120,115 70,120 120,125" fill="rgba(22, 13, 15, 0.08)" />
        <polygon points="120,38 113,120 127,120" fill="url(#goldNeedleFill)" />
        <polygon points="120,202 113,120 127,120" fill="#171411" />
        <circle cx="120" cy="120" r="7" fill="#ffffff" stroke="#171411" strokeWidth="2.5" />
      </motion.svg>
    </div>
  );
}
