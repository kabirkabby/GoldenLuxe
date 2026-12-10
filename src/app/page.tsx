"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Compass,
  Droplets,
  Headphones,
  Luggage,
  Sun,
} from "lucide-react";
import {
  ORYVIA_CTA_BANNER,
  ORYVIA_EXPERIENCE_POLAROIDS,
  ORYVIA_GUIDES,
  ORYVIA_HERO,
  ORYVIA_JOURNAL,
  ORYVIA_JOURNEYS,
  ORYVIA_SMART_TAGS,
  OryviaSmartTag,
} from "@/data/oryvia";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { OryviaButton, PlaneSvg } from "@/components/oryvia/OryviaButton";
import { AccentLink } from "@/components/oryvia/AccentLink";
import { FlightArc } from "@/components/oryvia/FlightArc";
import { TheOryviaWaySection } from "@/components/oryvia/TheOryviaWaySection";
import { JourneyCard } from "@/components/oryvia/JourneyCard";
import { FilmShowcaseSection } from "@/components/oryvia/FilmShowcaseSection";
import { TestimonialsSection } from "@/components/oryvia/TestimonialsMarquee";
import { WhyOryviaSection } from "@/components/oryvia/WhyOryviaSection";
import { CircularSeal } from "@/components/oryvia/CircularSeal";
import { FaqAccordionSection } from "@/components/oryvia/FaqAccordionSection";

function SmartTagIcon({
  name,
  variant,
}: {
  name: OryviaSmartTag["iconName"];
  variant: "cream" | "pine";
}) {
  const cls =
    variant === "pine" ? "w-5 h-5 text-[#faf8f3]" : "w-5 h-5 text-[#1d3a2d]";
  switch (name) {
    case "luggage":
      return <Luggage className={cls} />;
    case "droplets":
      return <Droplets className={cls} />;
    case "sun":
      return <Sun className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "headphones":
      return <Headphones className={cls} />;
  }
}

export default function HomePage() {
  const homeJourneys = ORYVIA_JOURNEYS.filter((j) => j.featuredOnHome);
  const featuredPost = ORYVIA_JOURNAL.find((p) => p.featured) ?? ORYVIA_JOURNAL[0];
  const secondaryPosts = ORYVIA_JOURNAL.filter((p) => p.id !== featuredPost.id).slice(
    0,
    3
  );
  const founder = ORYVIA_GUIDES[0];

  return (
    <div className="bg-[#f1eee6] text-[#121a16]">
      {/* 1. HERO SECTION */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[760px] sm:min-h-[840px] w-full rounded-[26px] sm:rounded-[28px] overflow-hidden bg-[#1d3a2d] flex flex-col justify-between px-5 sm:px-10 lg:px-14 pt-28 sm:pt-32 pb-6 sm:pb-8">
          {/* Background Image & Gradient Scrim */}
          <Image
            src={ORYVIA_HERO.image}
            alt="Winding road through sweeping green mountain valley"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,26,22,0.55) 0%, rgba(18,26,22,0.15) 45%, rgba(18,26,22,0.65) 100%)",
            }}
          />

          {/* Main Hero Grid */}
          <div className="relative z-10 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto py-8 sm:py-10">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-6">
              <EyebrowPill variant="glass">{ORYVIA_HERO.eyebrow}</EyebrowPill>

              <BlurRevealText
                plain={ORYVIA_HERO.headlinePlain}
                italic={ORYVIA_HERO.headlineItalic}
                as="h1"
                immediate
                italicClassName="text-[#faf8f3] block mt-1"
                className="text-[54px] sm:text-[84px] lg:text-[108px] font-medium leading-[0.96] tracking-[-0.05em] text-[#faf8f3]"
              />

              <p className="text-[17px] sm:text-[19px] text-[#faf8f3]/88 leading-[1.55] tracking-[-0.01em] max-w-[470px]">
                {ORYVIA_HERO.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-1">
                <OryviaButton href="/journeys" variant="ember">
                  Explore Journeys
                </OryviaButton>
                <OryviaButton href="/about" variant="glass">
                  Discover ORYVIA
                </OryviaButton>
              </div>
            </div>

            {/* Right Flight Arc Overlay */}
            <div className="hidden lg:flex lg:col-span-5 justify-end items-center">
              <FlightArc fromLabel="LIS" toLabel="KYO" />
            </div>
          </div>

          {/* Bottom Stats Bar + Next Departure Boarding Card */}
          <div className="relative z-10 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            {/* Stats Glass Strip */}
            <div className="lg:col-span-8 rounded-[20px] bg-[#121a16]/52 backdrop-blur-xl border border-[#faf8f3]/16 px-5 sm:px-7 py-4 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-0 sm:divide-x sm:divide-[#faf8f3]/15">
              {ORYVIA_HERO.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx > 0 ? "sm:pl-6" : ""}
                >
                  <div className="text-[28px] sm:text-[36px] font-medium tracking-[-0.035em] leading-[1.1] text-[#faf8f3]">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#faf8f3]/70">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Next Departure Floating Card */}
            <Link
              href={ORYVIA_HERO.nextDeparture.href}
              className="lg:col-span-4 rounded-[20px] bg-[#faf8f3] p-2.5 flex items-center gap-3.5 shadow-2xl hover:-translate-y-0.5 transition-transform duration-300 group"
            >
              <div className="relative w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] rounded-[14px] overflow-hidden bg-[#1d3a2d] shrink-0">
                <Image
                  src={ORYVIA_HERO.nextDeparture.image}
                  alt={ORYVIA_HERO.nextDeparture.title}
                  fill
                  sizes="90px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#ee6a3c]">
                  {ORYVIA_HERO.nextDeparture.eyebrow}
                </div>
                <div className="mt-0.5 text-[18px] font-medium text-[#121a16] tracking-[-0.02em] truncate">
                  {ORYVIA_HERO.nextDeparture.title}
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-[#666b64]">
                  <span className="font-medium text-[#121a16]">
                    {ORYVIA_HERO.nextDeparture.fromCode}
                  </span>
                  <span className="flex-1 border-t border-dashed border-[#121a16]/25" />
                  <PlaneSvg className="w-3 h-3 text-[#ee6a3c]" />
                  <span className="flex-1 border-t border-dashed border-[#121a16]/25" />
                  <span className="font-medium text-[#121a16]">
                    {ORYVIA_HERO.nextDeparture.toCode}
                  </span>
                </div>
                <div className="mt-1 text-[12px] text-[#666b64] truncate">
                  {ORYVIA_HERO.nextDeparture.meta}
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. THE ORYVIA WAY */}
      <TheOryviaWaySection />

      {/* 3. EXPLORE JOURNEYS */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowPill variant="sage">EXPLORE</EyebrowPill>
              <BlurRevealText
                plain="Find a journey that"
                italic="feels like yours."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4 lg:pb-1">
              <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55]">
                Choose from carefully designed escapes made for curious travelers,
                slow explorers, adventure seekers, and unforgettable weekends.
              </p>
              <AccentLink href="/journeys">View All Journeys</AccentLink>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {homeJourneys.map((journey, idx) => (
              <JourneyCard key={journey.id} journey={journey} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPERIENCE (DARK FOREST PINE SECTION WITH POLAROIDS) */}
      <section className="px-2.5 sm:px-4 my-8">
        <div className="rounded-[28px] bg-[#1d3a2d] text-[#faf8f3] py-20 sm:py-28 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-[1120px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
              <div className="lg:col-span-7 space-y-5">
                <EyebrowPill variant="dark">EXPERIENCE</EyebrowPill>
                <BlurRevealText
                  plain="Travel is not about seeing more."
                  italic="It’s about feeling more."
                  as="h2"
                  italicClassName="text-[#ee6a3c] block mt-1"
                  className="text-[38px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.04] tracking-[-0.04em] text-[#faf8f3]"
                />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-[16px] sm:text-[17px] text-[#faf8f3]/80 leading-[1.55]">
                  We design journeys around moments that matter — local encounters,
                  beautiful landscapes, spontaneous discoveries, and the freedom to
                  explore at your own pace.
                </p>
                <OryviaButton href="/gallery" variant="light">
                  Explore Our Gallery
                </OryviaButton>
              </div>
            </div>

            {/* 3 Taped Polaroid Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10 pb-6">
              {ORYVIA_EXPERIENCE_POLAROIDS.map((card, idx) => (
                <motion.div
                  key={card.number}
                  initial={{ opacity: 0, y: 24, rotate: card.rotation }}
                  whileInView={{
                    opacity: 1,
                    y: card.offsetY,
                    rotate: card.rotation,
                  }}
                  whileHover={{ rotate: 0, y: card.offsetY - 8, scale: 1.02 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative bg-[#faf8f3] text-[#121a16] rounded-[14px] p-3 sm:p-3.5 pb-6 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.45)] max-w-[340px] mx-auto w-full"
                >
                  {/* Top Masking Tape Strip */}
                  <div
                    className="polaroid-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 rounded-[2px] -rotate-1 z-20"
                    aria-hidden="true"
                  />

                  <div className="relative h-[270px] sm:h-[290px] w-full rounded-[8px] overflow-hidden bg-[#121a16]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 90vw, 330px"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-4 px-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] font-medium text-[#ee6a3c]">
                        {card.number}
                      </span>
                      <h3 className="font-editorial text-[26px] leading-[1.15] text-[#121a16]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[14px] text-[#666b64]">
                      {card.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE JOURNEY (FILM SHOWCASE) */}
      <FilmShowcaseSection />

      {/* 6. TRAVEL SMART (5 HANGING LUGGAGE TAGS) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowPill variant="sage">TRAVEL SMART</EyebrowPill>
              <BlurRevealText
                plain="Everything you need."
                italic="Nothing you don’t."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55]">
                From the first booking to the final return, we make every detail
                simple, clear, and stress-free.
              </p>
              <OryviaButton href="/contact" variant="pine">
                Plan Your Journey
              </OryviaButton>
            </div>
          </div>

          {/* Horizontal Wire Rail */}
          <div className="relative pt-2">
            <div
              className="hidden lg:block w-full h-[1.5px] bg-[#121a16]/25"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 items-start">
              {ORYVIA_SMART_TAGS.map((tag, idx) => {
                const isPine = tag.variant === "pine";
                return (
                  <motion.div
                    key={tag.id}
                    initial={{ opacity: 0, y: 18, rotate: tag.rotation }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: tag.rotation,
                    }}
                    whileHover={{ rotate: 0, y: -6 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 180,
                      damping: 16,
                      delay: idx * 0.05,
                    }}
                    className="flex flex-col items-center origin-top"
                  >
                    {/* Hanging String */}
                    <div
                      className="hidden lg:block w-[1.5px] bg-[#121a16]/25"
                      style={{ height: tag.wireHeight }}
                      aria-hidden="true"
                    />

                    {/* Luggage Tag Card */}
                    <div
                      className={`w-full rounded-[20px] p-5 sm:p-6 shadow-[0_14px_34px_rgba(18,26,22,0.06)] border ${
                        isPine
                          ? "bg-[#1d3a2d] text-[#faf8f3] border-[#1d3a2d]"
                          : "bg-[#faf8f3] text-[#121a16] border-[#121a16]/8"
                      }`}
                    >
                      {/* Grommet Hole */}
                      <div className="flex justify-center mb-4">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border-2 ${
                            isPine
                              ? "bg-[#f1eee6] border-[#faf8f3]/45"
                              : "bg-[#f1eee6] border-[#121a16]/15"
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Circle Icon */}
                      <div className="flex justify-center">
                        <span
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isPine ? "bg-[#ee6a3c]" : "bg-[#cdd7c2]"
                          }`}
                        >
                          <SmartTagIcon name={tag.iconName} variant={tag.variant} />
                        </span>
                      </div>

                      <h3 className="mt-5 text-center text-[18px] font-medium tracking-[-0.015em]">
                        {tag.title}
                      </h3>
                      <p
                        className={`mt-2 text-center text-[13px] leading-[1.45] ${
                          isPine ? "text-[#faf8f3]/75" : "text-[#666b64]"
                        }`}
                      >
                        {tag.description}
                      </p>

                      {/* Dashed Divider & Tag Number */}
                      <div
                        className={`mt-6 pt-3.5 border-t border-dashed text-center font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                          isPine
                            ? "border-[#faf8f3]/20 text-[#faf8f3]/65"
                            : "border-[#121a16]/15 text-[#a3a69e]"
                        }`}
                      >
                        {tag.tagLabel}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. TRAVELER STORIES */}
      <TestimonialsSection />

      {/* 8. WHY ORYVIA (COMPASS + 6 PROMISES) */}
      <WhyOryviaSection />

      {/* 9. MEET ORYVIA (PASSPORT CARD) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowPill variant="sage">MEET ORYVIA</EyebrowPill>
              <BlurRevealText
                plain="People who"
                italic="know the way."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55]">
                Behind every ORYVIA journey is a team of curious travelers, local
                experts, and passionate storytellers dedicated to making your trip
                meaningful.
              </p>
              <AccentLink href="/about#guides">Meet Our Team</AccentLink>
            </div>
          </div>

          {/* Dark Pine Passport Booklet Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[26px] bg-[#1d3a2d] text-[#faf8f3] p-6 sm:p-10 shadow-[0_24px_60px_rgba(18,26,22,0.16)] overflow-hidden"
          >
            {/* Passport Header Line */}
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#faf8f3]/12 font-mono text-[11px] uppercase tracking-[0.12em] text-[#faf8f3]/55">
              <span>PASSPORT · PASSEPORT</span>
              <span>ORYVIA</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Portrait */}
              <div className="lg:col-span-4 relative h-[320px] sm:h-[380px] rounded-[18px] overflow-hidden bg-[#121a16]">
                <Image
                  src={founder.portrait}
                  alt={`${founder.givenName} ${founder.surname}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover"
                />
              </div>

              {/* Passport Fields & Quote */}
              <div className="lg:col-span-8 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      SURNAME
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.surname}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      GIVEN NAME
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.givenName}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      BASED IN
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.basedIn}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      ROLE
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.role}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      ISSUED
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.issued}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                      JOURNEYS LED
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      {founder.journeysLed}
                    </div>
                  </div>
                </div>

                <div className="border-t border-dashed border-[#faf8f3]/18 pt-6">
                  <p className="text-[19px] sm:text-[23px] font-medium leading-[1.38] tracking-[-0.02em] text-[#faf8f3]/95 max-w-2xl">
                    {founder.quote}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
                  <div className="font-mono text-[11px] sm:text-[12px] tracking-[0.14em] text-[#faf8f3]/38 leading-relaxed break-all">
                    <div>{founder.mrzLine1}</div>
                    <div>{founder.mrzLine2}</div>
                  </div>

                  <div className="shrink-0 self-end">
                    <CircularSeal
                      text="• LISBON • KYOTO • PATAGONIA • MERZOUGA "
                      variant="ember"
                      size={98}
                      centerIcon="compass"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. THE JOURNAL */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowPill variant="sage">THE JOURNAL</EyebrowPill>
              <BlurRevealText
                plain="Stories worth"
                italic="traveling for."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55]">
                Destination guides, travel inspiration, local stories, and ideas for
                your next escape.
              </p>
              <AccentLink href="/journal">Read All Stories</AccentLink>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Featured Article */}
            <Link
              href={`/journal/${featuredPost.slug}`}
              className="lg:col-span-6 group block"
            >
              <div className="relative h-[260px] sm:h-[300px] w-full rounded-[20px] overflow-hidden bg-[#1d3a2d]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 550px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-5 space-y-2.5">
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#a3a69e]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{featuredPost.readTime}</span>
                </div>

                <h3 className="text-[24px] sm:text-[26px] font-medium text-[#121a16] tracking-[-0.025em] leading-[1.2] group-hover:text-[#1d3a2d] transition-colors">
                  {featuredPost.title}
                </h3>

                <p className="text-[15px] text-[#666b64] leading-[1.5]">
                  {featuredPost.excerpt}
                </p>

                <div className="pt-2 inline-flex items-center gap-2.5 text-[15px] font-medium text-[#121a16]">
                  <span>Read story</span>
                  <span className="w-7 h-7 rounded-lg bg-[#cdd7c2] text-[#1d3a2d] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#1d3a2d] group-hover:text-[#faf8f3]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>

            {/* Right 3 Stacked Articles */}
            <div className="lg:col-span-6 divide-y divide-[#121a16]/12">
              {secondaryPosts.map((post, idx) => (
                <Link
                  key={post.id}
                  href={`/journal/${post.slug}`}
                  className={`group flex items-center gap-5 ${
                    idx === 0 ? "pb-6" : "py-6"
                  }`}
                >
                  <div className="relative w-[132px] sm:w-[150px] h-[98px] sm:h-[112px] rounded-[14px] overflow-hidden bg-[#1d3a2d] shrink-0">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="150px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#a3a69e]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-[18px] sm:text-[20px] font-medium text-[#121a16] tracking-[-0.015em] leading-[1.3] group-hover:text-[#1d3a2d] transition-colors">
                      {post.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. GOOD TO KNOW (FAQ) */}
      <FaqAccordionSection />

      {/* 12. START EXPLORING CTA BANNER */}
      <section className="py-12 sm:py-16">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="relative min-h-[500px] sm:min-h-[560px] rounded-[28px] overflow-hidden bg-[#1d3a2d] p-5 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <Image
              src={ORYVIA_CTA_BANNER.image}
              alt="Hot air balloons soaring over golden valley"
              fill
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(18,26,22,0.18) 0%, rgba(18,26,22,0.45) 100%)",
              }}
            />

            {/* Left Animated Flight Arc */}
            <div className="relative z-10 w-full lg:w-1/2 flex items-end lg:self-end pt-12 lg:pt-0">
              <FlightArc fromLabel="YOU" toLabel="ANYWHERE" />
            </div>

            {/* Right Frosted Dark Glass CTA Card */}
            <div className="relative z-10 w-full lg:w-[460px] rounded-[22px] bg-[#121a16]/52 backdrop-blur-xl border border-[#faf8f3]/18 p-7 sm:p-10 text-[#faf8f3] space-y-5">
              <EyebrowPill variant="dark">{ORYVIA_CTA_BANNER.eyebrow}</EyebrowPill>

              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.035em] text-[#faf8f3]">
                {ORYVIA_CTA_BANNER.headline}
              </h2>

              <p className="text-[15px] sm:text-[16px] text-[#faf8f3]/80 leading-[1.55]">
                {ORYVIA_CTA_BANNER.subtitle}
              </p>

              <div className="pt-2">
                <OryviaButton href="/contact" variant="ember">
                  {ORYVIA_CTA_BANNER.ctaLabel}
                </OryviaButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
