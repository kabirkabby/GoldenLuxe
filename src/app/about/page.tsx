"use client";

import React from "react";
import Image from "next/image";
import { Compass } from "lucide-react";
import { ORYVIA_GUIDES } from "@/data/oryvia";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { SplitFlapStat } from "@/components/oryvia/SplitFlapStat";
import { CircularSeal } from "@/components/oryvia/CircularSeal";

const ABOUT_PILLARS = [
  {
    number: "01",
    title: "Thoughtfully Curated",
    description: "No generic commercial itineraries.",
  },
  {
    number: "02",
    title: "Locally Rooted",
    description: "Generational Amritsar hosts, guides, and kitchens.",
  },
  {
    number: "03",
    title: "Elder & Family Friendly",
    description: "Unrushed schedules tailored to your family's comfort.",
  },
  {
    number: "04",
    title: "Zero Tourist Traps",
    description: "Transparent quotes with zero unscheduled commission stops.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f1eee6] text-[#160d0f]">
      {/* Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[480px] sm:min-h-[560px] rounded-[28px] overflow-hidden bg-[#4a0d16] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-12 sm:pb-16 flex flex-col justify-end">
          <Image
            src="/images/distinction/guest-golden-temple-turban.jpg"
            alt="Travelers honoring Golden Temple parikrama in Amritsar"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(22,13,15,0.42) 0%, rgba(22,13,15,0.28) 45%, rgba(22,13,15,0.86) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full space-y-5">
            <EyebrowPill variant="glass">OUR STORY</EyebrowPill>
            <BlurRevealText
              plain="We believe Amritsar is best experienced with"
              italic="grace & unhurried warmth."
              as="h1"
              immediate
              italicClassName="text-[#debf85]"
              className="text-[38px] sm:text-[60px] lg:text-[72px] font-medium leading-[1.03] tracking-[-0.045em] text-[#faf8f3] max-w-4xl"
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/82 max-w-xl leading-[1.55]">
                Golden Luxe Tours was built for discerning travelers, NRI
                families, and cultural explorers who want respectful sacred access,
                immaculate private chauffeurs, and genuine Punjabi hospitality.
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#160d0f]/50 backdrop-blur-md border border-[#debf85]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#debf85]" />
                <span>GOLDEN LUXE / ABOUT</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist: Mission & Vision */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-5">
            <EyebrowPill variant="champagne">WHY WE EXIST</EyebrowPill>
            <BlurRevealText
              plain="Better travel creates"
              italic="cherished family memories."
              as="h2"
              className="text-[38px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#faf8f3] p-8 sm:p-10 border border-[#4a0d16]/10 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#614929]">
                OUR MISSION
              </span>
              <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] leading-[1.2]">
                Make sacred & cultural journeys effortless.
              </h3>
              <p className="text-[16px] text-[#665c58] leading-[1.55]">
                From airport pickup and Wagah Border timing to elder-friendly
                darshan pacing, we handle every detail so your family can be fully
                present.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#4a0d16] text-[#faf8f3] p-8 sm:p-10 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#debf85]">
                OUR PROMISE
              </span>
              <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] leading-[1.2]">
                Homely hospitality, never commercial rush.
              </h3>
              <p className="text-[16px] text-[#faf8f3]/80 leading-[1.55]">
                Whether dining at our Kuch Khaas home table or walking old-city
                katras, we treat every guest with authentic Punjabi warmth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Numbers (Dark Maroon Split-Flap) */}
      <section className="px-2.5 sm:px-4">
        <div className="rounded-[28px] bg-[#4a0d16] text-[#faf8f3] py-20 sm:py-24 px-6 sm:px-10">
          <div className="max-w-[1120px] mx-auto text-center">
            <EyebrowPill variant="dark">OUR NUMBERS</EyebrowPill>
            <BlurRevealText
              plain="Eight years of"
              italic="devoted hospitality."
              as="h2"
              italicClassName="text-[#debf85]"
              className="mt-5 text-[36px] sm:text-[50px] font-medium leading-[1.06] tracking-[-0.04em] text-[#faf8f3]"
            />

            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <SplitFlapStat
                value="8+"
                label="YEARS EXPERIENCE"
                variant="on-dark"
              />
              <SplitFlapStat
                value="500+"
                label="GLOBAL GUESTS"
                variant="on-dark"
              />
              <SplitFlapStat
                value="5.0★"
                label="VERIFIED RATING"
                variant="on-dark"
              />
              <SplitFlapStat
                value="100%"
                label="PRIVATE TOURS"
                variant="on-dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Golden Luxe Split */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative h-[420px] sm:h-[480px] rounded-[24px] overflow-hidden bg-[#4a0d16] shadow-xl">
              <Image
                src="/images/distinction/guest-punjabi-village.jpg"
                alt="Guests enjoying rural Punjabi cultural hospitality"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6">
              <CircularSeal
                text="GOLDEN LUXE • AMRITSAR • SINCE 2018 • "
                variant="gold"
                size={112}
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <EyebrowPill variant="champagne">WHY GOLDEN LUXE?</EyebrowPill>
            <BlurRevealText
              plain="Journeys guided by people"
              italic="who call Amritsar home."
              as="h2"
              className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.04em]"
            />

            <div className="pt-2 divide-y divide-[#4a0d16]/12 border-y border-[#4a0d16]/12">
              {ABOUT_PILLARS.map((item) => (
                <div
                  key={item.number}
                  className="py-5 flex items-baseline gap-6"
                >
                  <span className="font-mono text-[11px] font-medium text-[#9b7746]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-medium text-[#160d0f]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#665c58] mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guides Section (Kept as-is until user provides real team details) */}
      <section id="guides" className="py-12 sm:py-20 scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-xl space-y-4">
            <EyebrowPill variant="champagne">OUR TEAM</EyebrowPill>
            <h2 className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.04em]">
              The hosts behind <span className="font-editorial text-[#4a0d16]">every mile.</span>
            </h2>
            <p className="text-[16px] text-[#665c58]">
              Team profiles coming soon — always one WhatsApp message away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ORYVIA_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="rounded-[24px] bg-[#4a0d16] text-[#faf8f3] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center"
              >
                <div className="relative w-full sm:w-44 h-60 sm:h-56 rounded-[16px] overflow-hidden shrink-0">
                  <Image
                    src={guide.portrait}
                    alt={`${guide.givenName} ${guide.surname}`}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>
                <div className="space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#debf85]">
                    {guide.role}
                  </div>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em]">
                    {guide.givenName} {guide.surname}
                  </h3>
                  <div className="font-mono text-[11px] text-[#faf8f3]/65">
                    {guide.basedIn} · Issued {guide.issued} · {guide.journeysLed} Journeys
                  </div>
                  <p className="text-[14px] text-[#faf8f3]/80 leading-relaxed">
                    {guide.quote}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
