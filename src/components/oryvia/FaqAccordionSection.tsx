"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";
import { FAQ_DATA, FAQ_SECTION_META } from "@/data/faqs";
import { EyebrowPill } from "./EyebrowPill";
import { BlurRevealText } from "./BlurRevealText";
import { AccentLink } from "./AccentLink";

export function FaqAccordionSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 scroll-mt-24">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <EyebrowPill variant="champagne">GOOD TO KNOW</EyebrowPill>

            <BlurRevealText
              plain="Everything you need"
              italic="before you go."
              as="h2"
              className="text-[40px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#160d0f]"
            />

            <p className="text-[16px] sm:text-[17px] text-[#665c58] leading-[1.55] max-w-sm">
              {FAQ_SECTION_META.subtitle}
            </p>

            <div className="pt-2">
              <AccentLink href="/contact">Talk to Our Concierge</AccentLink>
            </div>
          </div>

          {/* Right Interactive Accordions */}
          <div className="lg:col-span-7 divide-y divide-[#4a0d16]/12 border-y border-[#4a0d16]/12">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIdx === idx;
              const numLabel = `Q.${String(idx + 1).padStart(2, "0")}`;
              return (
                <div key={numLabel} className="py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-8">
                      <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#9b7746] shrink-0">
                        {numLabel}
                      </span>
                      <span className="text-[18px] sm:text-[20px] font-medium text-[#160d0f] tracking-[-0.015em] group-hover:text-[#4a0d16] transition-colors">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#4a0d16] text-[#debf85]"
                          : "bg-[#ede3cf] text-[#4a0d16] group-hover:bg-[#4a0d16] group-hover:text-[#debf85]"
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pl-[46px] sm:pl-[62px] pr-12 pt-3.5 text-[15px] sm:text-[16px] text-[#665c58] leading-[1.6]">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
