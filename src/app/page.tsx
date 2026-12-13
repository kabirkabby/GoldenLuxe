"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Car,
  Clock,
  Headphones,
  PlaneLanding,
  ShieldCheck,
  Sun,
} from "lucide-react";
import { TOURS_DATA } from "@/data/tours";
import { GOLDEN_LUXE_JOURNAL } from "@/data/goldenLuxeJournal";
import { HERO_CONTENT } from "@/data/siteContent";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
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

const EXPERIENCE_POLAROIDS = [
  {
    number: "01",
    title: "Sacred Sanctums",
    caption: "Unhurried Amrit Vela & Palki Sahib darshans.",
    image: "/images/guests/guests-golden-temple-night.jpg",
    rotation: -2.2,
    offsetY: 0,
  },
  {
    number: "02",
    title: "Kuch Khaas Dining",
    caption: "Authentic home-cooked Punjabi feasts.",
    image: "/images/kuch-khaas/dal-makhani-kadai.jpg",
    rotation: 0.8,
    offsetY: 36,
  },
  {
    number: "03",
    title: "Community & Langar",
    caption: "Sharing seva, stories & warm meals together.",
    image: "/images/guests/guests-langar-hall.jpg",
    rotation: 2.2,
    offsetY: 12,
  },
];

const SMART_TAGS = [
  {
    id: "tag-1",
    tagLabel: "TAG 01",
    title: "Warm Airport Welcome",
    description: "We greet you at arrivals with chilled water & zero stress.",
    variant: "white" as const,
    rotation: -1.6,
    wireHeight: 42,
    icon: PlaneLanding,
  },
  {
    id: "tag-2",
    tagLabel: "TAG 02",
    title: "Gentle Sacred Guidance",
    description: "Respectful help with scarves, footwear & temple customs.",
    variant: "obsidian" as const,
    rotation: 1.4,
    wireHeight: 54,
    icon: ShieldCheck,
  },
  {
    id: "tag-3",
    tagLabel: "TAG 03",
    title: "Beat the Crowds",
    description: "Timed Golden Temple & Wagah departures skip queues.",
    variant: "white" as const,
    rotation: -0.9,
    wireHeight: 38,
    icon: Sun,
  },
  {
    id: "tag-4",
    tagLabel: "TAG 04",
    title: "Your Pace, Your Way",
    description: "Private AC car that pauses whenever your family needs.",
    variant: "obsidian" as const,
    rotation: 1.7,
    wireHeight: 48,
    icon: Car,
  },
  {
    id: "tag-5",
    tagLabel: "TAG 05",
    title: "24/7 Local Friend",
    description: "Fluent English & Punjabi care just one message away.",
    variant: "white" as const,
    rotation: -1.4,
    wireHeight: 40,
    icon: Headphones,
  },
];

const HERO_STATS = [
  { value: "8+", label: "YEARS EXPERIENCE" },
  { value: "500+", label: "GLOBAL GUESTS" },
  { value: "5.0★", label: "VERIFIED RATING" },
  { value: "24/7", label: "CONCIERGE CARE" },
];

export default function HomePage() {
  const [heroSlide, setHeroSlide] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const polaroidSectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroBgY = useTransform(heroScroll, [0, 1], [0, 42]);

  const { scrollYProgress: polaroidScroll } = useScroll({
    target: polaroidSectionRef,
    offset: ["start end", "end start"],
  });
  const polaroidParallax = useTransform(polaroidScroll, [0, 1], [24, -24]);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_CONTENT.slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const featuredPost =
    GOLDEN_LUXE_JOURNAL.find((p) => p.featured) ?? GOLDEN_LUXE_JOURNAL[0];
  const secondaryPosts = GOLDEN_LUXE_JOURNAL.filter(
    (p) => p.id !== featuredPost.id
  ).slice(0, 3);

  return (
    <div className="bg-[#FDFBF9] text-[#171411]">
      {/* 1. HERO SECTION (FULL-BLEED MOBILE + MOBILE-ONLY BANNER + DESKTOP VH FIT) */}
      <section ref={heroRef} className="p-0 sm:p-4">
        <div className="relative min-h-[100svh] sm:min-h-[680px] lg:h-[calc(100svh-2rem)] lg:min-h-[620px] lg:max-h-[820px] w-full rounded-none sm:rounded-[28px] overflow-hidden bg-[#171411] flex flex-col justify-between px-4 sm:px-10 lg:px-14 pt-24 sm:pt-28 lg:pt-24 pb-5 sm:pb-7">
          {/* Scroll-Parallax Background */}
          <motion.div
            style={{ scale: heroBgScale, y: heroBgY }}
            className="absolute inset-0 z-0"
          >
            {/* Mobile-only portrait banner */}
            <Image
              src="/images/hero/golden-temple-guests-mobile.jpg"
              alt="Guests gathered warmly in front of the Golden Temple at night"
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover object-center md:hidden"
            />
            {/* Desktop landscape banner */}
            {HERO_CONTENT.slides.map((slide, idx) => {
              const isActive = idx === heroSlide;
              return (
                <div
                  key={slide.id}
                  className={`hidden md:block absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    unoptimized
                    sizes="100vw"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}
            {/* Slight Black Overlay for crisp text readability */}
            <div className="absolute inset-0 z-10 bg-black/45 pointer-events-none" />
          </motion.div>

          {/* Main Hero Copy (No subheading, no WORLD-ATQ FlightArc) */}
          <div className="relative z-20 max-w-[1280px] w-full mx-auto my-auto py-8 sm:py-10">
            <div className="max-w-2xl space-y-5">
              <BlurRevealText
                plain="Discover Amritsar."
                italic="Feel at Home."
                as="h1"
                immediate
                italicClassName="text-[#DAB46D] block mt-1"
                className="text-[44px] sm:text-[64px] lg:text-[78px] font-medium leading-[1.0] tracking-[-0.04em] text-white"
              />

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-[16px] sm:text-[18px] text-white/90 leading-[1.55] tracking-[-0.01em] max-w-[490px]"
              >
                Visiting Amritsar for the first time? From your warm airport
                welcome to peaceful Golden Temple darshans and a seat at our
                family table, we take care of every detail.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-nowrap items-center gap-2 sm:gap-4 pt-1"
              >
                <OryviaButton href="/tours" variant="white-gold">
                  Explore Our Tours
                </OryviaButton>
                <OryviaButton href="/contact" variant="glass">
                  Plan Your Journey
                </OryviaButton>
              </motion.div>
            </div>
          </div>

          {/* Bottom Stats Bar + Kuch Khaas Floating Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 max-w-[1280px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-4 items-end"
          >
            {/* Stats Glass Strip (Smoked Glass Finish) */}
            <div className="lg:col-span-8 rounded-[20px] bg-[#171411]/55 backdrop-blur-xl border border-[#DAB46D]/25 px-5 sm:px-7 py-4 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-0 sm:divide-x sm:divide-[#DAB46D]/20">
              {HERO_STATS.map((stat, idx) => (
                <div key={stat.label} className={idx > 0 ? "sm:pl-6" : ""}>
                  <div className="text-[28px] sm:text-[36px] font-medium tracking-[-0.035em] leading-[1.1] text-[#DAB46D]">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] text-[#FDFBF9]/85">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Kuch Khaas Signature Floating Card */}
            <Link
              href="/kuch-khaas"
              className="group lg:col-span-4 rounded-[20px] bg-white p-2.5 flex items-center gap-3.5 shadow-2xl border border-[#DAB46D]/45 hover:border-[#DAB46D] transition-colors duration-300"
            >
              <div className="relative w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] rounded-[14px] overflow-hidden bg-[#620003] shrink-0">
                <Image
                  src="/images/kuch-khaas/chaat-platter.jpg"
                  alt="Kuch Khaas authentic home-cooked feast"
                  fill
                  sizes="90px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex-1 min-w-0 pr-2">
                <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#620003]">
                  SIGNATURE LIVING EXPERIENCE
                </div>
                <div className="mt-0.5 text-[18px] font-medium text-[#171411] group-hover:text-[#620003] transition-colors tracking-[-0.02em] truncate">
                  Kuch Khaas Home Feast
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-[10px] text-[#171411]/65">
                  <span className="font-medium text-[#171411]">ATQ</span>
                  <span className="flex-1 border-t border-dashed border-[#620003]/30" />
                  <PlaneSvg className="w-3 h-3 text-[#DAB46D] transition-transform duration-300 group-hover:translate-x-1.5" />
                  <span className="flex-1 border-t border-dashed border-[#620003]/30" />
                  <span className="font-medium text-[#171411]">HOME</span>
                </div>
                <div className="mt-1 text-[12px] text-[#171411]/65 truncate">
                  3.5–4 hrs · Max 8 Guests · Family Table
                </div>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. SECOND SECTION (NO SUBHEADING + GURUDWARAS / FOOD / TRADITIONS) */}
      <TheOryviaWaySection />

      {/* 3. SIGNATURE AMRITSAR ITINERARIES (WHITE WIDER CARDS, GOLDEN "ITINERARIES.") */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <BlurRevealText
                plain="Signature Amritsar"
                italic="itineraries."
                as="h2"
                italicClassName="text-[#9C752A]"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4 lg:pb-1">
              <p className="text-[16px] sm:text-[17px] text-[#171411]/70 leading-[1.55]">
                Explore our private 2-Night and 3-Night journeys thoughtfully
                crafted around sacred pilgrimage, heritage, and culinary depth.
              </p>
              <AccentLink href="/tours">Explore All Packages</AccentLink>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {TOURS_DATA.map((tour, idx) => (
              <JourneyCard key={tour.id} tour={tour} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BEST & SAFEST EXPERIENCE (MAROON SECTION WITH SCROLL-PARALLAX POLAROIDS) */}
      <section ref={polaroidSectionRef} className="px-2.5 sm:px-4 my-8">
        <div className="rounded-[28px] bg-[#620003] text-[#FDFBF9] py-20 sm:py-28 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-[1120px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 sm:mb-20">
              <div className="lg:col-span-7">
                <BlurRevealText
                  plain="We ensure the best"
                  italic="and safest experience."
                  as="h2"
                  italicClassName="text-[#DAB46D] block mt-1"
                  className="text-[38px] sm:text-[52px] lg:text-[58px] font-medium leading-[1.04] tracking-[-0.04em] text-[#FDFBF9]"
                />
              </div>

              <div className="lg:col-span-5 space-y-5">
                <p className="text-[16px] sm:text-[17px] text-[#FDFBF9]/82 leading-[1.55]">
                  New to Punjab? With verified private chauffeurs, respectful
                  temple guidance, and trusted local kitchens, your family is
                  cared for at every step.
                </p>
                <OryviaButton href="/gallery" variant="light">
                  Explore Our Gallery
                </OryviaButton>
              </div>
            </div>

            {/* 3 Interactive Taped Polaroid Cards (Hover-reactive & Touch-draggable) */}
            <motion.div
              style={{ y: polaroidParallax }}
              className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-10 pb-6"
            >
              {EXPERIENCE_POLAROIDS.map((card, idx) => (
                <motion.div
                  key={card.number}
                  drag
                  dragSnapToOrigin
                  dragElastic={0.42}
                  dragTransition={{ bounceStiffness: 220, bounceDamping: 18 }}
                  initial={{ opacity: 0, y: 36, rotate: card.rotation }}
                  whileInView={{
                    opacity: 1,
                    y: card.offsetY,
                    rotate: card.rotation,
                  }}
                  whileHover={{
                    rotate: idx % 2 === 0 ? 1.8 : -1.8,
                    x: idx === 0 ? -8 : idx === 2 ? 8 : 0,
                    scale: 1.03,
                    zIndex: 20,
                    transition: { type: "spring", stiffness: 260, damping: 18 },
                  }}
                  whileDrag={{
                    scale: 1.05,
                    rotate: 0,
                    zIndex: 30,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative bg-white text-[#171411] rounded-[14px] p-3 sm:p-3.5 pb-6 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.55)] max-w-[340px] mx-auto w-full cursor-grab active:cursor-grabbing select-none"
                >
                  <div
                    className="polaroid-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 rounded-[2px] -rotate-1 z-20 pointer-events-none"
                    aria-hidden="true"
                  />

                  <div className="relative h-[270px] sm:h-[290px] w-full rounded-[8px] overflow-hidden bg-[#171411]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 768px) 90vw, 330px"
                      className="object-cover pointer-events-none"
                    />
                  </div>

                  <div className="mt-4 px-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] font-medium text-[#620003]">
                        {card.number}
                      </span>
                      <h3 className="font-editorial text-[26px] leading-[1.15] text-[#171411]">
                        {card.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-[14px] text-[#171411]/70">
                      {card.caption}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. THE EXPERIENCE (FILM SHOWCASE) */}
      <FilmShowcaseSection />

      {/* 6. HOW WE CARE FOR YOU (5 HANGING LUGGAGE TAGS) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <BlurRevealText
                plain="Thoughtful touches."
                italic="Zero stress."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-[16px] sm:text-[17px] text-[#171411]/70 leading-[1.55]">
                From the moment your flight lands in Amritsar to your final
                farewell, here is what we do to make your trip effortless.
              </p>
              <OryviaButton href="/contact" variant="obsidian">
                Plan Your Journey
              </OryviaButton>
            </div>
          </div>

          <div className="relative pt-2">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block w-full h-[1.5px] bg-[#620003]/25 origin-left"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 items-start">
              {SMART_TAGS.map((tag, idx) => {
                const isDark = tag.variant === "obsidian";
                const Icon = tag.icon;
                return (
                  <motion.div
                    key={tag.id}
                    initial={{ opacity: 0, y: 18, rotate: tag.rotation }}
                    whileInView={{
                      opacity: 1,
                      y: 0,
                      rotate: tag.rotation,
                    }}
                    whileHover={{
                      rotate: tag.rotation * -1.35,
                      transition: { type: "spring", stiffness: 240, damping: 14 },
                    }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 180,
                      damping: 16,
                      delay: idx * 0.05,
                    }}
                    className="flex flex-col items-center origin-top"
                  >
                    <div
                      className="hidden lg:block w-[1.5px] bg-[#620003]/25"
                      style={{ height: tag.wireHeight }}
                      aria-hidden="true"
                    />

                    <div
                      className={`w-full rounded-[20px] p-5 sm:p-6 shadow-[0_14px_34px_rgba(23,20,17,0.06)] border ${
                        isDark
                          ? "bg-[#620003] text-[#FDFBF9] border-[#620003]"
                          : "bg-white text-[#171411] border-[#171411]/10"
                      }`}
                    >
                      <div className="flex justify-center mb-4">
                        <span
                          className={`w-3.5 h-3.5 rounded-full border-2 ${
                            isDark
                              ? "bg-[#FDFBF9] border-[#DAB46D]/60"
                              : "bg-[#FDFBF9] border-[#620003]/30"
                          }`}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="flex justify-center">
                        <span
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            isDark ? "bg-[#DAB46D]" : "bg-[#FDFBF9]"
                          }`}
                        >
                          <Icon
                            className={`w-5 h-5 ${
                              isDark ? "text-[#171411]" : "text-[#620003]"
                            }`}
                          />
                        </span>
                      </div>

                      <h3 className="mt-5 text-center text-[18px] font-medium tracking-[-0.015em]">
                        {tag.title}
                      </h3>
                      <p
                        className={`mt-2 text-center text-[13px] leading-[1.45] ${
                          isDark ? "text-[#FDFBF9]/80" : "text-[#171411]/70"
                        }`}
                      >
                        {tag.description}
                      </p>

                      <div
                        className={`mt-6 pt-3.5 border-t border-dashed text-center font-mono text-[10px] font-medium uppercase tracking-[0.1em] ${
                          isDark
                            ? "border-[#DAB46D]/30 text-[#DAB46D]/85"
                            : "border-[#171411]/15 text-[#171411]/50"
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

      {/* 7. GUEST REFLECTIONS */}
      <TestimonialsSection />

      {/* 8. WHY GOLDEN LUXE (COMPASS + 6 PROMISES) */}
      <WhyOryviaSection />

      {/* 9. KUCH KHAAS PASSPORT BOOKLET SECTION */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <BlurRevealText
                plain="A seat at our"
                italic="Kuch Khaas table."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[16px] sm:text-[17px] text-[#171411]/70 leading-[1.55]">
                Step inside our welcoming Amritsar family home—not a commercial
                restaurant, but an intimate kitchen where spices, stories, and
                meals are shared together.
              </p>
              <AccentLink href="/kuch-khaas">Explore Kuch Khaas</AccentLink>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[26px] bg-[#620003] text-[#FDFBF9] p-6 sm:p-10 shadow-[0_24px_60px_rgba(23,20,17,0.2)] overflow-hidden"
          >
            <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#DAB46D]/25 font-mono text-[11px] uppercase tracking-[0.12em] text-[#DAB46D]/85">
              <span>HOME KITCHEN · HOSPITALITY</span>
              <span>KUCH KHAAS</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-4 relative h-[320px] sm:h-[380px] rounded-[18px] overflow-hidden bg-[#171411]">
                <Image
                  src="/images/kuch-khaas/kitchen-service-counter.jpg"
                  alt="Kuch Khaas welcoming Amritsar home kitchen"
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      EXPERIENCE
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      Kuch Khaas
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      SETTING
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      Family Home Kitchen
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      LOCATION
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      Amritsar, Punjab
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      SESSIONS
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      Home Feast & High Tea
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      GROUP SIZE
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      Max 8 Guests
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/75">
                      CUISINE
                    </div>
                    <div className="mt-1 text-[17px] sm:text-[19px] font-medium">
                      100% Fresh Homestyle
                    </div>
                  </div>
                </div>

                <div className="border-t border-dashed border-[#DAB46D]/25 pt-6">
                  <p className="text-[19px] sm:text-[23px] font-medium leading-[1.38] tracking-[-0.02em] text-[#FDFBF9]/95 max-w-2xl">
                    &ldquo;Every dish is prepared fresh, by hand, and shared
                    together around our family dining table with genuine laughter
                    and warmth.&rdquo;
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
                  <div className="font-mono text-[11px] sm:text-[12px] tracking-[0.14em] text-[#DAB46D]/45 leading-relaxed break-all">
                    <div>P&lt;GLTKUCH&lt;&lt;KHAAS&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</div>
                    <div>ASR2018&lt;&lt;HOME&lt;&lt;KITCHEN&lt;&lt;FAMILY&lt;&lt;TABLE&lt;&lt;&lt;&lt;&lt;&lt;08</div>
                  </div>

                  <div className="shrink-0 self-end">
                    <CircularSeal
                      text="• KUCH KHAAS • HOME KITCHEN • AMRITSAR • "
                      variant="gold"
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

      {/* 10. THE JOURNAL (4 AUTHENTIC AMRITSAR STORIES) */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <BlurRevealText
                plain="Stories worth"
                italic="traveling for."
                as="h2"
                className="text-[40px] sm:text-[54px] lg:text-[60px] font-medium leading-[1.04] tracking-[-0.04em] text-[#171411]"
              />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <p className="text-[16px] sm:text-[17px] text-[#171411]/70 leading-[1.55]">
                Insider guides to Golden Temple etiquette, walled-city culinary
                lanes, and planning peaceful family visits to Amritsar.
              </p>
              <AccentLink href="/journal">Read All Stories</AccentLink>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Featured Article */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <Link
                href={`/journal/${featuredPost.slug}`}
                className="group block"
              >
                <div className="relative h-[260px] sm:h-[300px] w-full rounded-[20px] overflow-hidden bg-[#620003]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 550px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#171411]/50">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{featuredPost.readTime}</span>
                  </div>

                  <h3 className="text-[24px] sm:text-[26px] font-medium text-[#171411] tracking-[-0.025em] leading-[1.2] group-hover:text-[#620003] transition-colors">
                    {featuredPost.title}
                  </h3>

                  <p className="text-[15px] text-[#171411]/70 leading-[1.5]">
                    {featuredPost.excerpt}
                  </p>

                  <div className="pt-2 inline-flex items-center gap-2.5 text-[15px] font-medium text-[#171411]">
                    <span>Read story</span>
                    <span className="w-7 h-7 rounded-lg bg-[#FDFBF9] text-[#620003] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#620003] group-hover:text-[#DAB46D]">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Right 3 Stacked Articles */}
            <div className="lg:col-span-6 divide-y divide-[#171411]/12">
              {secondaryPosts.map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={`/journal/${post.slug}`}
                    className={`group flex items-center gap-5 ${
                      idx === 0 ? "pb-6" : "py-6"
                    }`}
                  >
                    <div className="relative w-[132px] sm:w-[150px] h-[98px] sm:h-[112px] rounded-[14px] overflow-hidden bg-[#620003] shrink-0">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="150px"
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <div className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-[#171411]/50">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{post.readTime}</span>
                      </div>
                      <h3 className="text-[18px] sm:text-[20px] font-medium text-[#171411] tracking-[-0.015em] leading-[1.3] group-hover:text-[#620003] transition-colors">
                        {post.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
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
          <div className="relative min-h-[500px] sm:min-h-[560px] rounded-[28px] overflow-hidden bg-[#620003] p-5 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <Image
              src="/images/hero/punjabi-royal-thali.jpg"
              alt="Authentic Punjabi hospitality in Amritsar"
              fill
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(23,20,17,0.28) 0%, rgba(23,20,17,0.68) 100%)",
              }}
            />

            {/* Left Animated Flight Arc */}
            <div className="relative z-10 w-full lg:w-1/2 flex items-end lg:self-end pt-12 lg:pt-0">
              <FlightArc fromLabel="YOU" toLabel="AMRITSAR" />
            </div>

            {/* Right Frosted Glass CTA Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full lg:w-[460px] rounded-[22px] bg-[#620003]/82 backdrop-blur-xl border border-[#DAB46D]/30 p-7 sm:p-10 text-[#FDFBF9] space-y-5"
            >
              <h2 className="text-[32px] sm:text-[40px] font-medium leading-[1.1] tracking-[-0.035em] text-[#FDFBF9]">
                First time in Amritsar? Welcome home.
              </h2>

              <p className="text-[15px] sm:text-[16px] text-[#FDFBF9]/85 leading-[1.55]">
                Whether you are visiting from overseas for the first time,
                traveling with elderly parents, or craving an authentic family
                meal, we will craft your journey with warmth and care.
              </p>

              <div className="pt-2">
                <OryviaButton href="/contact" variant="white-gold">
                  Plan Your Journey
                </OryviaButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
