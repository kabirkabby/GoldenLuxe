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
    description: "No generic itineraries.",
  },
  {
    number: "02",
    title: "Locally Connected",
    description: "Real people. Real stories.",
  },
  {
    number: "03",
    title: "Flexible by Design",
    description: "Travel on your terms.",
  },
  {
    number: "04",
    title: "Always Human",
    description: "Personal support from start to finish.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#f1eee6] text-[#121a16]">
      {/* Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[480px] sm:min-h-[560px] rounded-[28px] overflow-hidden bg-[#1d3a2d] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-12 sm:pb-16 flex flex-col justify-end">
          <Image
            src="https://framerusercontent.com/images/vHxrYPqO9H5ojRVUqXDRXxHZT38.jpg?width=1400&height=1867"
            alt="Travelers on sunlit alpine ridge"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,26,22,0.35) 0%, rgba(18,26,22,0.25) 45%, rgba(18,26,22,0.82) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full space-y-5">
            <EyebrowPill variant="glass">OUR STORY</EyebrowPill>
            <BlurRevealText
              plain="We believe the world is best experienced, not simply visited."
              as="h1"
              immediate
              className="text-[40px] sm:text-[62px] lg:text-[74px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3] max-w-4xl"
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/80 max-w-xl leading-[1.55]">
                ORYVIA was created for travelers who want more than a checklist of
                places. We create thoughtful journeys that connect people with
                landscapes, cultures, stories, and moments that stay long after the
                trip ends.
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121a16]/45 backdrop-blur-md border border-[#faf8f3]/20 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#ee6a3c]" />
                <span>ORYVIA / ABOUT</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist: Mission & Vision */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-5">
            <EyebrowPill variant="sage">WHY WE EXIST</EyebrowPill>
            <BlurRevealText
              plain="Better travel creates"
              italic="deeper connections."
              as="h2"
              className="text-[38px] sm:text-[52px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em]"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[24px] bg-[#faf8f3] p-8 sm:p-10 border border-[#121a16]/8 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ee6a3c]">
                OUR MISSION
              </span>
              <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] leading-[1.2]">
                Make meaningful travel feel effortless.
              </h3>
              <p className="text-[16px] text-[#666b64] leading-[1.55]">
                We handle the details so you can focus on the experience.
              </p>
            </div>

            <div className="rounded-[24px] bg-[#1d3a2d] text-[#faf8f3] p-8 sm:p-10 space-y-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ee6a3c]">
                OUR VISION
              </span>
              <h3 className="text-[26px] sm:text-[30px] font-medium tracking-[-0.025em] leading-[1.2]">
                A world explored with curiosity and respect.
              </h3>
              <p className="text-[16px] text-[#faf8f3]/78 leading-[1.55]">
                We believe better travel creates deeper connections between
                travelers and the places they visit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Numbers (Dark Pine Split-Flap) */}
      <section className="px-2.5 sm:px-4">
        <div className="rounded-[28px] bg-[#1d3a2d] text-[#faf8f3] py-20 sm:py-24 px-6 sm:px-10">
          <div className="max-w-[1120px] mx-auto text-center">
            <EyebrowPill variant="dark">OUR NUMBERS</EyebrowPill>
            <BlurRevealText
              plain="Six years of"
              italic="quiet obsession."
              as="h2"
              italicClassName="text-[#ee6a3c]"
              className="mt-5 text-[36px] sm:text-[50px] font-medium leading-[1.06] tracking-[-0.04em] text-[#faf8f3]"
            />

            <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-8">
              <SplitFlapStat
                value="6+"
                label="YEARS TRAVEL EXPERIENCE"
                variant="on-dark"
              />
              <SplitFlapStat
                value="35+"
                label="DESTINATIONS"
                variant="on-dark"
              />
              <SplitFlapStat
                value="2.4K+"
                label="TRAVELERS"
                variant="on-dark"
              />
              <SplitFlapStat
                value="120+"
                label="JOURNEYS"
                variant="on-dark"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why ORYVIA Split */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative h-[420px] sm:h-[480px] rounded-[24px] overflow-hidden bg-[#1d3a2d] shadow-xl">
              <Image
                src="https://framerusercontent.com/images/b14oNykYhCm73XvLMKhUjywcWA.jpg?width=1400&height=1867"
                alt="Curated Amalfi Coastline"
                fill
                sizes="(max-width: 1024px) 100vw, 440px"
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -right-6">
              <CircularSeal
                text="ORYVIA • CURATED JOURNEYS • SINCE 2019 • "
                variant="ember"
                size={112}
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <EyebrowPill variant="sage">WHY ORYVIA?</EyebrowPill>
            <BlurRevealText
              plain="Travel planned by people"
              italic="who actually travel."
              as="h2"
              className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.04em]"
            />

            <div className="pt-2 divide-y divide-[#121a16]/12 border-y border-[#121a16]/12">
              {ABOUT_PILLARS.map((item) => (
                <div
                  key={item.number}
                  className="py-5 flex items-baseline gap-6"
                >
                  <span className="font-mono text-[11px] font-medium text-[#ee6a3c]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-[20px] font-medium text-[#121a16]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] text-[#666b64] mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section id="guides" className="py-12 sm:py-20 scroll-mt-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="max-w-xl space-y-4">
            <EyebrowPill variant="sage">OUR GUIDES</EyebrowPill>
            <h2 className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.04em]">
              The team behind <span className="font-editorial text-[#1d3a2d]">every mile.</span>
            </h2>
            <p className="text-[16px] text-[#666b64]">
              Curious travelers, local experts and passionate storytellers —
              always one message away.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ORYVIA_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="rounded-[24px] bg-[#1d3a2d] text-[#faf8f3] p-6 sm:p-8 flex flex-col sm:flex-row gap-6 items-center"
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
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#ee6a3c]">
                    {guide.role}
                  </div>
                  <h3 className="text-[24px] font-medium tracking-[-0.02em]">
                    {guide.givenName} {guide.surname}
                  </h3>
                  <div className="font-mono text-[11px] text-[#faf8f3]/60">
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
