"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { ORYVIA_FILM } from "@/data/oryvia";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { CircularSeal } from "./CircularSeal";
import { OryviaButton } from "./OryviaButton";

export function FilmShowcaseSection() {
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <EyebrowPill variant="sage">{ORYVIA_FILM.eyebrow}</EyebrowPill>
          <BlurRevealText
            plain={ORYVIA_FILM.headlinePlain}
            italic={ORYVIA_FILM.headlineItalic}
            as="h2"
            className="mt-5 text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
          />
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#666b64] leading-[1.55]">
            {ORYVIA_FILM.subtitle}
          </p>
        </div>

        {/* Film Landscape Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 h-[380px] sm:h-[560px] lg:h-[640px] w-full rounded-[26px] overflow-hidden bg-[#121a16] shadow-[0_24px_60px_rgba(18,26,22,0.14)] group cursor-pointer"
          onClick={() => setFilmOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFilmOpen(true);
            }
          }}
          aria-label="Open ORYVIA journey preview film"
        >
          <Image
            src={ORYVIA_FILM.image}
            alt="Traveler photographing road trip in open valley"
            fill
            sizes="(max-width: 1200px) 100vw, 1160px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,26,22,0.12) 0%, rgba(18,26,22,0.28) 60%, rgba(18,26,22,0.72) 100%)",
            }}
          />

          {/* Center Rotating Play Seal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="transition-transform duration-300 group-hover:scale-105">
              <CircularSeal
                text="• PLAY THE FILM • THE ORYVIA JOURNEY "
                variant="glass"
                size={126}
                centerIcon="plane"
              />
            </div>
          </div>

          {/* Bottom Left Stat HUD */}
          <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 max-w-[270px] rounded-[18px] bg-[#121a16]/48 backdrop-blur-xl border border-[#faf8f3]/16 p-4 sm:p-5 text-[#faf8f3]">
            <div className="font-led text-[40px] sm:text-[52px] leading-none">
              {ORYVIA_FILM.statValue}
            </div>
            <p className="mt-2 text-[13px] sm:text-[14px] text-[#faf8f3]/85 leading-[1.45]">
              {ORYVIA_FILM.statLabel}
            </p>
          </div>

          {/* Bottom Right Metadata */}
          <div className="hidden sm:flex items-center gap-2 absolute bottom-7 right-7 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#faf8f3]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ee6a3c]" />
            <span>{ORYVIA_FILM.filmMeta}</span>
          </div>
        </motion.div>

        {/* Closing Editorial Quote */}
        <p className="mt-10 text-center font-editorial text-[26px] sm:text-[32px] text-[#121a16]">
          {ORYVIA_FILM.closingQuote}
        </p>
      </div>

      {/* Interactive Film Preview Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#121a16]/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setFilmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-[26px] bg-[#1d3a2d] border border-[#faf8f3]/15 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                aria-label="Close film modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#121a16]/60 text-[#faf8f3] hover:bg-[#ee6a3c] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-[280px] sm:h-[440px]">
                <Image
                  src={ORYVIA_FILM.image}
                  alt="ORYVIA Journey Story"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1d3a2d] via-[#121a16]/30 to-transparent" />
              </div>

              <div className="p-6 sm:p-9 text-[#faf8f3] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ee6a3c]">
                    {ORYVIA_FILM.filmMeta}
                  </span>
                  <h3 className="mt-1.5 text-[24px] sm:text-[28px] font-medium tracking-[-0.02em]">
                    The ORYVIA Field Reel
                  </h3>
                  <p className="mt-1 text-[15px] text-[#faf8f3]/75 max-w-lg">
                    A quiet visual chronicle from Patagonia ridges to autumn gardens in Kyoto. Ready to build your own chapter?
                  </p>
                </div>
                <OryviaButton href="/journeys" variant="ember">
                  Explore Journeys
                </OryviaButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
