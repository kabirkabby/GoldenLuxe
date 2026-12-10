"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Route,
  Handshake,
  Headphones,
  Leaf,
} from "lucide-react";
import { ORYVIA_PROMISES, OryviaPromise } from "@/data/oryvia";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { InteractiveCompass } from "./InteractiveCompass";

function PromiseIcon({ name }: { name: OryviaPromise["iconName"] }) {
  const cls = "w-4 h-4 text-[#1d3a2d]";
  switch (name) {
    case "sparkles":
      return <Sparkles className={cls} />;
    case "mapPin":
      return <MapPin className={cls} />;
    case "route":
      return <Route className={cls} />;
    case "handshake":
      return <Handshake className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
    case "leaf":
      return <Leaf className={cls} />;
  }
}

export function WhyOryviaSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <EyebrowPill variant="sage">WHY ORYVIA</EyebrowPill>

            <BlurRevealText
              plain="Six promises behind"
              italic="every journey."
              as="h2"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
            />

            <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55] max-w-sm">
              Thoughtful design, local know-how and real people on call — so all
              you have to do is show up and feel it.
            </p>

            <div className="pt-2">
              <InteractiveCompass
                angle={ORYVIA_PROMISES[activeIndex].compassAngle}
              />
            </div>
          </div>

          {/* Right 01–06 Promise Rows */}
          <div className="lg:col-span-7 divide-y divide-[#121a16]/12 border-y border-[#121a16]/12">
            {ORYVIA_PROMISES.map((item, idx) => {
              const isActive = activeIndex === idx;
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
                      isActive ? "text-[#ee6a3c]" : "text-[#a3a69e]"
                    }`}
                  >
                    {item.number}
                  </span>

                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                      isActive ? "bg-[#cdd7c2]" : "bg-[#cdd7c2]/75 group-hover:bg-[#cdd7c2]"
                    }`}
                  >
                    <PromiseIcon name={item.iconName} />
                  </span>

                  <div>
                    <h3 className="text-[20px] font-medium text-[#121a16] tracking-[-0.015em] leading-[1.3]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[15px] text-[#666b64] leading-[1.5]">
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
