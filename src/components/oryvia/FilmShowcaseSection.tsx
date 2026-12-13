"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Maximize2, Volume2, VolumeX, X } from "lucide-react";
import { BlurRevealText } from "./BlurRevealText";
import { OryviaButton } from "./OryviaButton";

export function FilmShowcaseSection() {
  const [muted, setMuted] = useState(true);
  const [filmOpen, setFilmOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const reelY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = !muted;
    setMuted(next);
    if (videoRef.current) {
      videoRef.current.muted = next;
    }
  };

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Vertical 9:16 Journey Reel */}
          <motion.div
            style={{ y: reelY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div
              onClick={() => setFilmOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFilmOpen(true);
                }
              }}
              aria-label="Open full-screen Amritsar journey film"
              className="relative w-full max-w-[340px] aspect-[9/16] rounded-[28px] overflow-hidden bg-[#171411] group cursor-pointer"
            >
              <video
                ref={videoRef}
                src="/videos/amritsar-journey.mp4"
                autoPlay
                loop
                muted={muted}
                playsInline
                preload="auto"
                className="w-full h-full object-cover"
              />

              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(23,20,17,0.12) 0%, rgba(23,20,17,0) 45%, rgba(23,20,17,0.68) 100%)",
                }}
              />

              {/* Top Controls: Mute Toggle & Expand */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                  className="w-9 h-9 rounded-full bg-[#171411]/65 backdrop-blur-md border border-[#DAB46D]/35 text-[#FDFBF9] hover:bg-[#620003] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-4 h-4 text-[#DAB46D]" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#DAB46D]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFilmOpen(true);
                  }}
                  aria-label="Expand video"
                  className="w-9 h-9 rounded-full bg-[#171411]/65 backdrop-blur-md border border-[#DAB46D]/35 text-[#FDFBF9] hover:bg-[#620003] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4 text-[#DAB46D]" />
                </button>
              </div>

              {/* Bottom Reel Caption */}
              <div className="absolute bottom-5 left-5 right-5 z-10 text-[#FDFBF9]">
                <div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-[#DAB46D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DAB46D]" />
                  <span>AMRITSAR IN MOTION</span>
                </div>
                <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#FDFBF9]/95">
                  Sacred dawns, old-city flavours &amp; warm hospitality.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy & Stat HUD */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <BlurRevealText
              plain="See where"
              italic="our journeys take you."
              as="h2"
              className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
            />

            <p className="text-[17px] sm:text-[18px] text-[#171411]/72 leading-[1.6] max-w-xl">
              Whether it is your very first glimpse of the Golden Temple or a
              warm evening at our family table, every moment is unhurried and
              deeply personal.
            </p>

            {/* Maroon Stat Card */}
            <div
              className="rounded-[22px] bg-[#620003] text-[#FDFBF9] p-6 sm:p-7 border border-[#DAB46D]/35 shadow-[0_18px_45px_rgba(98,0,3,0.18)] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div>
                <div className="font-led text-[42px] sm:text-[52px] leading-none text-[#DAB46D]">
                  500+
                </div>
                <p className="mt-2 text-[14px] sm:text-[15px] text-[#FDFBF9]/88 leading-[1.45] max-w-xs">
                  international &amp; NRI guests welcomed across Amritsar with
                  5-star care.
                </p>
              </div>

              <div className="flex flex-col items-start sm:items-end gap-3 shrink-0">
                <div className="inline-flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#DAB46D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#DAB46D]" />
                  <span>GOLDEN TEMPLE → WAGAH → KUCH KHAAS</span>
                </div>
                <OryviaButton href="/tours" variant="white-gold">
                  Explore Our Tours
                </OryviaButton>
              </div>
            </div>

            <p className="font-editorial text-[26px] sm:text-[32px] text-[#620003]">
              Some places are better experienced than explained.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Vertical Film Modal */}
      <AnimatePresence>
        {filmOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#171411]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setFilmOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[400px] aspect-[9/16] max-h-[88vh] rounded-[26px] bg-[#171411] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setFilmOpen(false)}
                aria-label="Close video modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#171411]/75 text-[#FDFBF9] hover:bg-[#620003] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <video
                src="/videos/amritsar-journey.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
