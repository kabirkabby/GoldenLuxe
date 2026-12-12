"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Car,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Utensils,
  Clock,
} from "lucide-react";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { InteractiveCompass } from "./InteractiveCompass";

const GOLDEN_LUXE_PROMISES = [
  {
    number: "01",
    title: "8+ Years of Local Mastery",
    description: "Deep heritage insight across Amritsar's walled lanes and sacred circuits.",
    compassAngle: 12,
    icon: Sparkles,
  },
  {
    number: "02",
    title: "Private Chauffeur Fleet",
    description: "Immaculate Innova Crystas & executive sedans with punctual, polite drivers.",
    compassAngle: 64,
    icon: Car,
  },
  {
    number: "03",
    title: "VIP Wagah Coordination",
    description: "Strategic departure timing for smooth stadium entry without bottlenecks.",
    compassAngle: 118,
    icon: Clock,
  },
  {
    number: "04",
    title: "Elder & Family Friendly Pacing",
    description: "100% private schedules adapted calmly around parents, elders, and kids.",
    compassAngle: 175,
    icon: HeartHandshake,
  },
  {
    number: "05",
    title: "Kuch Khaas Home Dining",
    description: "Authentic home-cooked Punjabi feasts shared around our private family table.",
    compassAngle: 238,
    icon: Utensils,
  },
  {
    number: "06",
    title: "Zero Tourist Traps",
    description: "Transparent quotes and zero unscheduled commission stops—ever.",
    compassAngle: 310,
    icon: ShieldCheck,
  },
];

export function WhyOryviaSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <EyebrowPill variant="champagne">THE GOLDEN LUXE DISTINCTION</EyebrowPill>

            <BlurRevealText
              plain="Why people travel with"
              italic="Golden Luxe Tours."
              as="h2"
              className="text-[38px] sm:text-[50px] lg:text-[56px] font-medium leading-[1.04] tracking-[-0.04em] text-[#160d0f]"
            />

            <p className="text-[16px] sm:text-[17px] text-[#665c58] leading-[1.55] max-w-sm">
              Welcoming over 500 international travelers and first-time visitors
              from the UK, USA, Canada, and Australia like family.
            </p>

            <div className="pt-2">
              <InteractiveCompass
                angle={GOLDEN_LUXE_PROMISES[activeIndex].compassAngle}
              />
            </div>
          </div>

          {/* Right 01–06 Promise Rows */}
          <div className="lg:col-span-7 divide-y divide-[#4a0d16]/12 border-y border-[#4a0d16]/12">
            {GOLDEN_LUXE_PROMISES.map((item, idx) => {
              const isActive = activeIndex === idx;
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  tabIndex={0}
                  className="group py-6 sm:py-7 flex items-center gap-5 sm:gap-7 cursor-default outline-none"
                >
                  <span
                    className={`font-mono text-[11px] font-medium tracking-[0.08em] transition-colors ${
                      isActive ? "text-[#9b7746]" : "text-[#a39790]"
                    }`}
                  >
                    {item.number}
                  </span>

                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isActive
                        ? "bg-[#ede3cf] text-[#4a0d16]"
                        : "bg-[#ede3cf]/75 text-[#4a0d16] group-hover:bg-[#ede3cf]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </span>

                  <div>
                    <h3 className="text-[20px] font-medium text-[#160d0f] tracking-[-0.015em] leading-[1.3]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] text-[#665c58] leading-[1.5]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
