import React from "react";
import Image from "next/image";
import { Check, Compass } from "lucide-react";
import {
  CHAUFFEUR_STANDARDS,
  FLEET_HERO,
  FLEET_VEHICLES,
} from "@/data/fleet";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { OryviaButton } from "@/components/oryvia/OryviaButton";

export default function FleetPage() {
  return (
    <div className="bg-[#f1eee6] text-[#160d0f]">
      {/* Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="rounded-[28px] bg-[#4a0d16] text-[#faf8f3] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18">
          <div className="max-w-[1120px] mx-auto space-y-6">
            <EyebrowPill variant="dark">{FLEET_HERO.eyebrow}</EyebrowPill>
            <BlurRevealText
              plain="Executive fleet &"
              italic="chauffeur standards."
              as="h1"
              immediate
              italicClassName="text-[#debf85] block mt-1"
              className="text-[42px] sm:text-[64px] lg:text-[76px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3]"
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/80 max-w-xl leading-[1.55]">
                {FLEET_HERO.subtitle}
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf8f3]/10 border border-[#debf85]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#debf85]" />
                <span>GOLDEN LUXE / FLEET</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Chauffeur Standards */}
      <section className="py-16 sm:py-22">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="rounded-[24px] bg-[#faf8f3] p-7 sm:p-10 border border-[#4a0d16]/10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CHAUFFEUR_STANDARDS.map((item) => (
              <div key={item.code} className="space-y-3">
                <span className="font-mono text-[12px] font-medium text-[#9b7746]">
                  {item.code}
                </span>
                <h2 className="text-[19px] font-medium text-[#160d0f]">
                  {item.title}
                </h2>
                <p className="text-[14px] text-[#665c58] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicles Showcase */}
      <section className="py-8 sm:py-16 pb-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto space-y-4">
            <EyebrowPill variant="champagne">OUR PRIVATE FLEET</EyebrowPill>
            <BlurRevealText
              plain="Select your"
              italic="preferred ride."
              as="h2"
              className="text-[38px] sm:text-[50px] font-medium leading-[1.04] tracking-[-0.04em]"
            />
          </div>

          <div className="space-y-8">
            {FLEET_VEHICLES.map((v, idx) => (
              <div
                key={idx}
                className="rounded-[24px] bg-[#faf8f3] border border-[#4a0d16]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center p-3 gap-6 shadow-sm"
              >
                <div className="lg:col-span-5 relative h-72 sm:h-88 w-full rounded-[18px] overflow-hidden bg-[#4a0d16]">
                  <Image
                    src={v.image}
                    alt={v.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover"
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-full bg-[#160d0f]/75 backdrop-blur-md border border-[#debf85]/30 font-mono text-[10px] uppercase tracking-[0.06em] text-[#debf85]">
                    {v.capacity}
                  </span>
                </div>

                <div className="lg:col-span-7 p-4 sm:p-6 space-y-5">
                  <div>
                    <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] text-[#160d0f]">
                      {v.name}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#614929] mt-1">
                      {v.tagline}
                    </p>
                  </div>

                  <div className="text-[14px] text-[#665c58]">
                    Luggage Capacity:{" "}
                    <strong className="text-[#160d0f] font-medium">
                      {v.luggage}
                    </strong>
                  </div>

                  <ul className="space-y-2 pt-3 border-t border-[#4a0d16]/10">
                    {v.features.map((f, fIdx) => (
                      <li
                        key={fIdx}
                        className="flex items-start gap-2.5 text-[14px] text-[#665c58]"
                      >
                        <Check className="w-4 h-4 text-[#614929] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <OryviaButton href="/contact" variant="maroon">
                      Reserve with Itinerary
                    </OryviaButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
