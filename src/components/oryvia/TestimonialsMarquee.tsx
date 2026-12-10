"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Pause, Play, Star } from "lucide-react";
import { ORYVIA_TESTIMONIALS, ORYVIA_STORY_STATS } from "@/data/oryvia";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { SplitFlapStat } from "./SplitFlapStat";

export function TestimonialsSection() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-20 sm:py-28 overflow-hidden">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 text-center">
        <EyebrowPill variant="sage">TRAVELER STORIES</EyebrowPill>
        <BlurRevealText
          plain="The best journeys"
          italic="stay with you."
          as="h2"
          className="mt-5 text-[38px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
        />
        <p className="mt-4 text-[17px] sm:text-[19px] text-[#666b64] tracking-[-0.01em] max-w-xl mx-auto">
          Real experiences from travelers who chose to explore the world differently.
        </p>

        {/* Split-Flap Stats Row */}
        <div className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-dashed lg:divide-[#121a16]/18">
          {ORYVIA_STORY_STATS.map((stat) => (
            <div key={stat.label} className="lg:px-4">
              <SplitFlapStat value={stat.value} label={stat.label} />
            </div>
          ))}
        </div>
      </div>

      {/* Postcard Testimonials Horizontal Marquee */}
      <div
        className={`marquee-wrapper relative mt-14 sm:mt-18 ${
          paused ? "marquee-paused" : ""
        }`}
      >
        <div className="animate-marquee-slow items-stretch py-3">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-stretch gap-5 pr-5 shrink-0">
              {ORYVIA_TESTIMONIALS.map((t) => (
                <article
                  key={`${dup}-${t.id}`}
                  className="w-[330px] sm:w-[490px] rounded-[22px] bg-[#faf8f3] p-6 sm:p-7 border border-[#121a16]/8 shadow-[0_10px_34px_rgba(18,26,22,0.05)] grid grid-cols-12 gap-5 shrink-0"
                >
                  {/* Left Quote */}
                  <div className="col-span-7 flex flex-col justify-between gap-5">
                    <div>
                      {/* Orange Outline Quote Mark */}
                      <svg
                        viewBox="0 0 32 24"
                        fill="none"
                        className="w-7 h-5 text-[#ee6a3c] mb-3"
                        aria-hidden="true"
                      >
                        <path
                          d="M12.5 2H5.5C3.84 2 2.5 3.34 2.5 5V12C2.5 13.66 3.84 15 5.5 15H9.5C9.5 18.04 7.04 20.5 4 20.5V22.5C8.14 22.5 11.5 19.14 11.5 15V5C11.5 3.34 12.84 2 12.5 2ZM28.5 2H21.5C19.84 2 18.5 3.34 18.5 5V12C18.5 13.66 19.84 15 21.5 15H25.5C25.5 18.04 23.04 20.5 20 20.5V22.5C24.14 22.5 27.5 19.14 27.5 15V5C27.5 3.34 28.84 2 28.5 2Z"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </svg>
                      <p className="text-[16px] sm:text-[19px] font-medium text-[#121a16] tracking-[-0.015em] leading-[1.36]">
                        {t.quote}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-[#ee6a3c]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  {/* Right Postcard Stamp & Address */}
                  <div className="col-span-5 border-l border-dashed border-[#121a16]/18 pl-4 sm:pl-5 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-2">
                      {/* Rotated Postmark Circle */}
                      <div className="w-12 h-12 rounded-full border border-[#ee6a3c]/45 flex flex-col items-center justify-center -rotate-12 text-[#ee6a3c]/80 font-mono text-[8px] leading-tight shrink-0">
                        <span>ORYVIA</span>
                        <span className="border-t border-[#ee6a3c]/35 pt-0.5 mt-0.5">
                          {t.year}
                        </span>
                      </div>

                      {/* Scalloped Stamp Avatar */}
                      <div className="relative w-14 h-16 sm:w-16 sm:h-18 rounded-[4px] bg-[#faf8f3] p-1 border border-dashed border-[#121a16]/25 shadow-xs rotate-2 shrink-0">
                        <div className="relative w-full h-full overflow-hidden rounded-[2px]">
                          <Image
                            src={t.avatar}
                            alt={t.name}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-[#121a16]/12 text-left">
                      <div className="pb-1.5 text-[15px] font-medium text-[#121a16]">
                        {t.name}
                      </div>
                      <div className="py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#121a16]/75">
                        {t.journey}
                      </div>
                      <div className="pt-1.5 text-[12px] text-[#666b64]">
                        {t.origin}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ))}
        </div>

        {/* Accessible Marquee Toggle */}
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 mt-3 flex justify-end">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume traveler stories" : "Pause traveler stories"}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#faf8f3] border border-[#121a16]/12 font-mono text-[10px] uppercase tracking-[0.08em] text-[#666b64] hover:text-[#121a16] cursor-pointer"
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{paused ? "Play" : "Pause"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
