"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { AccentLink } from "./AccentLink";
import { WavyRoute } from "./WavyRoute";

export function TheOryviaWaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-20, 40]);

  return (
    <section ref={sectionRef} className="relative py-20 sm:py-28 overflow-hidden">
      <div className="relative max-w-[1260px] mx-auto px-5 sm:px-8">
        {/* Left Floating Tilted Card */}
        <motion.div
          style={{ y: leftY }}
          initial={{ opacity: 0, rotate: -9, scale: 0.94 }}
          whileInView={{ opacity: 1, rotate: -6, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute left-6 xl:left-10 -top-2 w-[178px] h-[220px] rounded-[18px] overflow-hidden shadow-[0_30px_50px_-25px_rgba(74,13,22,0.4)] border border-[#debf85]/40 bg-[#4a0d16] -rotate-6 z-10"
        >
          <Image
            src="/images/distinction/guest-golden-temple-group.jpg"
            alt="Guests visiting Sri Harmandir Sahib in Amritsar"
            fill
            sizes="180px"
            className="object-cover"
          />
        </motion.div>

        {/* Right Floating Tilted Card */}
        <motion.div
          style={{ y: rightY }}
          initial={{ opacity: 0, rotate: 9, scale: 0.94 }}
          whileInView={{ opacity: 1, rotate: 5, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute right-6 xl:right-10 top-14 w-[166px] h-[204px] rounded-[18px] overflow-hidden shadow-[0_30px_50px_-25px_rgba(74,13,22,0.4)] border border-[#debf85]/40 bg-[#4a0d16] rotate-5 z-10"
        >
          <Image
            src="/images/distinction/guest-heritage-family.jpg"
            alt="Family exploring Amritsar heritage"
            fill
            sizes="170px"
            className="object-cover"
          />
        </motion.div>

        {/* Centered Editorial Copy */}
        <div className="relative z-20 max-w-[680px] mx-auto text-center">
          <EyebrowPill variant="champagne">THE GOLDEN LUXE WAY</EyebrowPill>

          <BlurRevealText
            plain="First time in Amritsar?"
            italic="You’re in caring hands."
            as="h2"
            className="mt-6 text-[36px] sm:text-[50px] lg:text-[56px] font-medium leading-[1.06] tracking-[-0.04em] text-[#160d0f]"
          />

          <p className="mt-6 text-[17px] sm:text-[18px] text-[#665c58] leading-[1.55] tracking-[-0.01em] max-w-[560px] mx-auto">
            Visiting India or Punjab for the first time should feel inspiring,
            never overwhelming. We greet you at the airport, guide you gently
            through sacred traditions, and look after your family like our own.
          </p>

          <div className="mt-8 flex justify-center">
            <AccentLink href="/about">Discover Our Story</AccentLink>
          </div>
        </div>

        {/* Scroll-Drawn Wavy Route */}
        <WavyRoute />
      </div>
    </section>
  );
}
