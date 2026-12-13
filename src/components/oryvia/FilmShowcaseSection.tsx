"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { BlurRevealText } from "./BlurRevealText";
import { CircularSeal } from "./CircularSeal";
import { OryviaButton } from "./OryviaButton";

export function FilmShowcaseSection() {
  const [filmOpen, setFilmOpen] = useState(false);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <BlurRevealText
            plain="See where"
            italic="our journeys take you."
            as="h2"
            className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#292725]"
          />
          <p className="mt-4 text-[17px] sm:text-[18px] text-[#292725]/70 leading-[1.55]">
            Whether it is your very first glimpse of the Golden Temple or a
            warm evening at our family table, every moment is unhurried and
            deeply personal.
          </p>
        </div>

        {/* Film Landscape Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 h-[380px] sm:h-[560px] lg:h-[640px] w-full rounded-[26px] overflow-hidden bg-[#243D35] shadow-[0_24px_60px_rgba(41,39,37,0.18)] group cursor-pointer"
          onClick={() => setFilmOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFilmOpen(true);
            }
          }}
          aria-label="Open Golden Luxe Tours preview"
        >
          <Image
            src="/images/hero/wagah-border-soldiers.jpg"
            alt="Attari-Wagah Border Beating Retreat ceremony"
            fill
            sizes="(max-width: 1200px) 100vw, 1160px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(41,39,37,0.16) 0%, rgba(41,39,37,0.28) 60%, rgba(36,61,53,0.82) 100%)",
            }}
          />

          {/* Center Rotating Play Seal */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="transition-transform duration-300 group-hover:scale-105">
              <CircularSeal
                text="• PLAY THE FILM • GOLDEN LUXE AMRITSAR "
                variant="glass"
                size={126}
                centerIcon="plane"
              />
            </div>
          </div>

          {/* Bottom Left Stat HUD */}
          <div className="absolute bottom-5 left-5 sm:bottom-7 sm:left-7 max-w-[280px] rounded-[18px] bg-[#243D35]/80 backdrop-blur-xl border border-[#D4A94D]/35 p-4 sm:p-5 text-[#F2E9D8]">
            <div className="font-led text-[40px] sm:text-[52px] leading-none text-[#D4A94D]">
              500+
            </div>
            <p className="mt-2 text-[13px] sm:text-[14px] text-[#F2E9D8]/85 leading-[1.45]">
              international & NRI guests welcomed across Amritsar with 5-star care.
            </p>
          </div>

          {/* Bottom Right Metadata */}
          <div className="hidden sm:flex items-center gap-2 absolute bottom-7 right-7 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F2E9D8]/90">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A94D]" />
            <span>GOLDEN TEMPLE → WAGAH → KUCH KHAAS</span>
          </div>
        </motion.div>

        {/* Closing Editorial Quote */}
        <p className="mt-10 text-center font-editorial text-[26px] sm:text-[32px] text-[#8D3038]">
          Some places are better experienced than explained.
        </p>
      </div>

      {/* Interactive Film Preview Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#292725]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setFilmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-[26px] bg-[#243D35] border border-[#D4A94D]/30 overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                aria-label="Close preview modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#292725]/70 text-[#F2E9D8] hover:bg-[#D4A94D] hover:text-[#292725] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-[280px] sm:h-[440px]">
                <Image
                  src="/images/hero/golden-temple-sunset-hd.jpg"
                  alt="Golden Luxe Tours Amritsar"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#243D35] via-[#243D35]/30 to-transparent" />
              </div>

              <div className="p-6 sm:p-9 text-[#F2E9D8] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D4A94D]">
                    SHORT FILM COMING SOON
                  </span>
                  <h3 className="mt-1.5 text-[24px] sm:text-[28px] font-medium tracking-[-0.02em]">
                    Amritsar Through Golden Luxe Eyes
                  </h3>
                  <p className="mt-1 text-[15px] text-[#faf8f3]/80 max-w-lg">
                    Our short film reel is being finalized. In the meantime, explore
                    our private chauffeur itineraries and Kuch Khaas dining table.
                  </p>
                </div>
                <OryviaButton href="/tours" variant="white-gold">
                  Explore Our Tours
                </OryviaButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
