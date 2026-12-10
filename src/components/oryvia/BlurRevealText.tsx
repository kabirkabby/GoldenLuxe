"use client";

import React from "react";
import { motion } from "framer-motion";

interface BlurRevealTextProps {
  plain: string;
  italic?: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  italicClassName?: string;
  delay?: number;
  immediate?: boolean;
}

export function BlurRevealText({
  plain,
  italic,
  as = "h2",
  className = "",
  italicClassName = "text-[#1d3a2d]",
  delay = 0,
  immediate = false,
}: BlurRevealTextProps) {
  const plainWords = plain.split(" ").filter(Boolean);
  const italicWords = italic ? italic.split(" ").filter(Boolean) : [];

  const Tag = motion[as];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.045,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: 12,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  return (
    <Tag
      className={className}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.2 } })}
    >
      {plainWords.map((word, idx) => (
        <React.Fragment key={`p-${idx}`}>
          <motion.span variants={wordVariants} className="inline-block">
            {word}
          </motion.span>
          {idx < plainWords.length - 1 || italicWords.length > 0 ? " " : ""}
        </React.Fragment>
      ))}
      {italicWords.length > 0 && (
        <span className={`font-editorial ${italicClassName}`}>
          {italicWords.map((word, idx) => (
            <React.Fragment key={`i-${idx}`}>
              <motion.span variants={wordVariants} className="inline-block">
                {word}
              </motion.span>
              {idx < italicWords.length - 1 ? " " : ""}
            </React.Fragment>
          ))}
        </span>
      )}
    </Tag>
  );
}
