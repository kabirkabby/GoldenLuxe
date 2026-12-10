"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { TOURS_DATA } from "@/data/tours";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { JourneyCard } from "@/components/oryvia/JourneyCard";

const TOUR_CATEGORIES = [
  "All Tours",
  "Spiritual & Iconic",
  "Rural & Cultural",
  "Sacred Pilgrimage",
  "Culinary & Living",
  "Old City Flavors",
];

export default function ToursPage() {
  const [selected, setSelected] = useState("All Tours");

  const visibleTours =
    selected === "All Tours"
      ? TOURS_DATA
      : TOURS_DATA.filter((t) => t.category === selected);

  return (
    <div className="bg-[#f1eee6] text-[#160d0f]">
      {/* Deep Maroon Rounded Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative rounded-[28px] bg-[#4a0d16] text-[#faf8f3] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18 overflow-hidden">
          <div className="max-w-[1180px] mx-auto">
            <EyebrowPill variant="dark">CURATED EXPEDITIONS</EyebrowPill>

            <BlurRevealText
              plain="Private Amritsar tours crafted"
              italic="around your pace."
              as="h1"
              immediate
              italicClassName="text-[#debf85]"
              className="mt-6 text-[40px] sm:text-[62px] lg:text-[74px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3] max-w-3xl"
            />

            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/78 leading-[1.55] max-w-md">
                From Golden Temple Amrit Vela darshans and Wagah Border VIP
                coordination to sacred Gurudwara circuits and old-city food walks.
              </p>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf8f3]/10 border border-[#debf85]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/90 w-fit">
                <Compass className="w-3.5 h-3.5 text-[#debf85]" />
                <span>GOLDEN LUXE / TOURS</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Grid Section */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <EyebrowPill variant="champagne">FIND YOUR RHYTHM</EyebrowPill>
            <BlurRevealText
              plain="Six signature itineraries,"
              italic="countless memories."
              as="h2"
              className="mt-5 text-[38px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.04] tracking-[-0.04em] text-[#160d0f]"
            />
          </div>

          {/* Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {TOUR_CATEGORIES.map((tab) => {
              const isActive = selected === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelected(tab)}
                  className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#faf8f3]"
                      : "text-[#665c58] hover:text-[#160d0f] bg-[#faf8f3] border border-[#4a0d16]/12"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tourFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#4a0d16]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>

          {/* 3-Column Wider Tour Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
          >
            {visibleTours.map((tour, idx) => (
              <JourneyCard key={tour.id} tour={tour} index={idx} />
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
