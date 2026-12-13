import React, { useId } from "react";
import { Compass } from "lucide-react";
import { PlaneSvg } from "./OryviaButton";

interface CircularSealProps {
  text?: string;
  variant?: "gold" | "glass" | "maroon";
  size?: number;
  centerIcon?: "plane" | "compass";
  className?: string;
}

export function CircularSeal({
  text = "GOLDEN LUXE • CURATED AMRITSAR • ",
  variant = "gold",
  size = 112,
  centerIcon = "plane",
  className = "",
}: CircularSealProps) {
  const pathId = useId().replace(/:/g, "");

  const styles = {
    gold: {
      bg: "bg-gold-gradient text-[#faf8f3]",
      textFill: "#faf8f3",
      innerRing: "border-[#faf8f3]/40",
    },
    glass: {
      bg: "bg-[#faf8f3]/20 backdrop-blur-md border border-[#debf85]/45 text-[#faf8f3]",
      textFill: "#faf8f3",
      innerRing: "border-[#debf85]/50",
    },
    maroon: {
      bg: "bg-[#171411] text-[#debf85] border border-[#debf85]/30",
      textFill: "#debf85",
      innerRing: "border-[#debf85]/35",
    },
  }[variant];

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full flex items-center justify-center shadow-lg select-none ${styles.bg} ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        className="w-full h-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id={pathId}
            d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill={styles.textFill}
          fontSize="8.3"
          fontWeight="500"
          letterSpacing="2.2"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <div
        className={`absolute inset-[27%] rounded-full border border-dashed flex items-center justify-center ${styles.innerRing}`}
      >
        {centerIcon === "compass" ? (
          <Compass className="w-5 h-5" />
        ) : (
          <PlaneSvg className="w-5 h-5" />
        )}
      </div>
    </div>
  );
}
