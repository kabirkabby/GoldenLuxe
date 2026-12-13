"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { TOURS_DATA } from "@/data/tours";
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
    <div className="bg-[#FDFBF9] text-[#171411]">
      {/* Dark Obsidian Rounded Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative rounded-[28px] bg-[#620003] text-[#FDFBF9] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18 overflow-hidden">
          <div className="max-w-[1180px] mx-auto">
            <BlurRevealText
              plain="Private Amritsar tours crafted"
              italic="around your pace."
              as="h1"
              immediate
              italicClassName="text-[#DAB46D]"
              className="text-[40px] sm:text-[62px] lg:text-[74px] font-medium leading-[1.02] tracking-[-0.045em] text-[#FDFBF9] max-w-3xl"
            />

            <div className="mt-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[16px] sm:text-[18px] text-[#FDFBF9]/78 leading-[1.55] max-w-md">
                From Golden Temple Amrit Vela darshans and Wagah Border VIP
                coordination to sacred Gurudwara circuits and old-city food walks.
              </p>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#FDFBF9]/10 border border-[#DAB46D]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#FDFBF9]/90 w-fit">
                <Compass className="w-3.5 h-3.5 text-[#DAB46D]" />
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
            <BlurRevealText
              plain="Signature Amritsar"
              italic="itineraries."
              as="h2"
              italicClassName="text-[#9C752A]"
              className="text-[38px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
            />
          </div>

          {/* Filter Pills (1-line horizontally scrollable) */}
          <div className="mt-10 flex flex-nowrap items-center justify-start md:justify-center gap-2 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TOUR_CATEGORIES.map((tab) => {
              const isActive = selected === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelected(tab)}
                  className={`relative shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#FDFBF9]"
                      : "text-[#171411]/70 hover:text-[#171411] bg-white border border-[#171411]/12"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="tourFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#620003]"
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
