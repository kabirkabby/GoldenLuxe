"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { JourneyCategory, ORYVIA_JOURNEYS } from "@/data/oryvia";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { JourneyCard } from "@/components/oryvia/JourneyCard";

const FILTER_TABS: ("All Journeys" | JourneyCategory)[] = [
  "All Journeys",
  "Adventure",
  "Coastal",
  "Mountains",
  "Culture",
  "Wellness",
  "Weekend Escapes",
];

export default function JourneysPage() {
  const [selected, setSelected] = useState<"All Journeys" | JourneyCategory>(
    "All Journeys"
  );

  const visibleJourneys =
    selected === "All Journeys"
      ? ORYVIA_JOURNEYS
      : ORYVIA_JOURNEYS.filter((j) => j.category === selected);

  return (
    <div className="bg-[#f1eee6] text-[#121a16]">
      {/* Dark Pine Rounded Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative rounded-[28px] bg-[#1d3a2d] text-[#faf8f3] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18 overflow-hidden">
          <div className="max-w-[1120px] mx-auto">
            <EyebrowPill variant="dark">EXPLORE ORYVIA</EyebrowPill>

            <BlurRevealText
              plain="Journeys made for the way you want to travel."
              as="h1"
              immediate
              className="mt-6 text-[42px] sm:text-[64px] lg:text-[78px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3] max-w-3xl"
            />

            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/75 leading-[1.55] max-w-md">
                From slow escapes to wild adventures, discover experiences
                designed around places, people, and moments worth remembering.
              </p>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf8f3]/10 border border-[#faf8f3]/15 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/90 w-fit">
                <Compass className="w-3.5 h-3.5 text-[#ee6a3c]" />
                <span>ORYVIA / JOURNEYS</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <EyebrowPill variant="sage">FIND YOUR RHYTHM</EyebrowPill>
            <BlurRevealText
              plain="Six journeys,"
              italic="countless moments."
              as="h2"
              className="mt-5 text-[38px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
            />
          </div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {FILTER_TABS.map((tab) => {
              const isActive = selected === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelected(tab)}
                  className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#faf8f3]"
                      : "text-[#666b64] hover:text-[#121a16] bg-[#faf8f3] border border-[#121a16]/10"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="journeyFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1d3a2d]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* Filtered Journey Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleJourneys.map((journey, idx) => (
              <JourneyCard key={journey.id} journey={journey} index={idx} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
