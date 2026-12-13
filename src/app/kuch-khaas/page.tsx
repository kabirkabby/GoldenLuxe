"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Clock } from "lucide-react";
import { KUCH_KHAAS_DATA } from "@/data/kuchKhaas";
import { KUCH_KHAAS_EXTRA } from "@/data/siteContent";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { OryviaButton } from "@/components/oryvia/OryviaButton";

export default function KuchKhaasPage() {
  const [activeTab, setActiveTab] = useState<"feast" | "hightea">("feast");

  return (
    <div className="bg-[#F2E9D8] text-[#292725]">
      {/* 1. HERO BANNER */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[520px] sm:min-h-[600px] rounded-[28px] overflow-hidden bg-[#243D35] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18 flex flex-col justify-end">
          <Image
            src="/images/kuch-khaas/dal-makhani-kadai.jpg"
            alt="Kuch Khaas slow-simmered Dal Makhani in copper kadai"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(36,61,53,0.45) 0%, rgba(36,61,53,0.38) 45%, rgba(36,61,53,0.88) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full space-y-6">
            <BlurRevealText
              plain="Kuch Khaas:"
              italic="A Seat at Our Family Table."
              as="h1"
              immediate
              italicClassName="text-[#D4A94D] block mt-1"
              className="text-[42px] sm:text-[64px] lg:text-[78px] font-medium leading-[1.02] tracking-[-0.045em] text-[#F2E9D8]"
            />
            <p className="text-[16px] sm:text-[18px] text-[#F2E9D8]/86 max-w-2xl leading-[1.55]">
              {KUCH_KHAAS_DATA.subtitle}. &ldquo;{KUCH_KHAAS_DATA.tagline}&rdquo;
            </p>
            <div className="pt-1 flex flex-wrap gap-3">
              <OryviaButton href="/contact" variant="white-gold">
                Reserve Family Table
              </OryviaButton>
              <OryviaButton
                href="https://wa.me/?text=Hello!%20I%20would%20like%20to%20reserve%20a%20seat%20at%20Kuch%20Khaas."
                variant="glass"
              >
                Inquire via WhatsApp
              </OryviaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PHILOSOPHY & HOME KITCHEN */}
      <section className="py-18 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <BlurRevealText
              plain="Hospitality as"
              italic="sacred tradition."
              as="h2"
              className="text-[38px] sm:text-[50px] font-medium leading-[1.05] tracking-[-0.04em]"
            />
            <div className="space-y-4 text-[16px] sm:text-[17px] text-[#292725]/70 leading-[1.65]">
              {KUCH_KHAAS_EXTRA.philosophyParagraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            <div className="pt-2 grid grid-cols-2 gap-6 max-w-md border-t border-[#292725]/12">
              <div className="pt-4">
                <div className="text-[22px] font-medium text-[#8D3038]">
                  Max 8 Guests
                </div>
                <div className="text-[13px] text-[#292725]/70">
                  Intimate, unrushed dining
                </div>
              </div>
              <div className="pt-4">
                <div className="text-[22px] font-medium text-[#8D3038]">
                  100% Homestyle
                </div>
                <div className="text-[13px] text-[#292725]/70">
                  Pure desi ghee & hand spices
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[380px] sm:h-[440px] rounded-[24px] overflow-hidden bg-[#243D35] shadow-xl">
            <Image
              src="/images/kuch-khaas/home-kitchen-interior.jpg"
              alt="Our welcoming Amritsar home kitchen"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. VISUAL GALLERY */}
      <section className="px-2.5 sm:px-4">
        <div className="rounded-[28px] bg-[#243D35] text-[#F2E9D8] py-18 sm:py-24 px-5 sm:px-8">
          <div className="max-w-[1120px] mx-auto space-y-12">
            <div className="max-w-2xl">
              <h2 className="text-[36px] sm:text-[48px] font-medium leading-[1.06] tracking-[-0.04em]">
                Inside our <span className="font-editorial text-[#D4A94D]">home kitchen.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {KUCH_KHAAS_EXTRA.gallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-[20px] bg-white text-[#292725] p-2.5 shadow-xl flex flex-col"
                >
                  <div className="relative h-64 rounded-[14px] overflow-hidden bg-[#243D35]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 350px"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#243D35]/70 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.08em] text-[#D4A94D]">
                      {item.tag}
                    </span>
                  </div>
                  <div className="p-3 pt-3.5 text-[16px] font-medium text-[#292725]">
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO CURATED SESSIONS */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <BlurRevealText
              plain="Choose your"
              italic="culinary gathering."
              as="h2"
              className="text-[38px] sm:text-[50px] font-medium leading-[1.04] tracking-[-0.04em]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {KUCH_KHAAS_DATA.sessions.map((session) => {
              const img =
                session.id === "hands-on-feast"
                  ? "/images/kuch-khaas/kitchen-service-counter.jpg"
                  : "/images/kuch-khaas/pav-bhaji-thali.jpg";
              return (
                <div
                  key={session.id}
                  className="rounded-[24px] bg-white border border-[#292725]/10 overflow-hidden shadow-sm flex flex-col justify-between p-3"
                >
                  <div>
                    <div className="relative h-64 rounded-[18px] overflow-hidden bg-[#243D35]">
                      <Image
                        src={img}
                        alt={session.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 520px"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#243D35]/70 backdrop-blur-sm font-mono text-[10px] uppercase tracking-[0.08em] text-[#D4A94D] flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        <span>{session.duration}</span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 space-y-4">
                      <div>
                        <h3 className="text-[24px] font-medium tracking-[-0.02em]">
                          {session.title}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#D4A94D] mt-1">
                          {session.timings}
                        </p>
                      </div>

                      <p className="text-[15px] text-[#292725]/70 leading-[1.6]">
                        {session.description}
                      </p>

                      <ul className="space-y-2 pt-2 border-t border-[#292725]/10">
                        {session.includes.map((inc, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-[14px] text-[#292725]"
                          >
                            <Check className="w-4 h-4 text-[#D4A94D] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 pt-4 border-t border-dashed border-[#292725]/15 flex items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#292725]/50">
                        IDEAL FOR
                      </div>
                      <div className="text-[13px] font-medium text-[#292725]">
                        {session.idealFor}
                      </div>
                    </div>
                    <OryviaButton href="/contact" variant="obsidian" compact>
                      Reserve Table
                    </OryviaButton>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE MENU EXPLORER */}
      <section className="py-16 sm:py-24 border-t border-[#292725]/12">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.035em]">
              The Kuch Khaas <span className="font-editorial text-[#8D3038]">Menu.</span>
            </h2>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("feast")}
                className={`relative px-5 py-2.5 rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                  activeTab === "feast"
                    ? "text-[#F2E9D8]"
                    : "bg-white text-[#292725]/70 border border-[#292725]/12"
                }`}
              >
                {activeTab === "feast" && (
                  <motion.span
                    layoutId="kuchKhaasMenuTab"
                    className="absolute inset-0 rounded-full bg-[#243D35]"
                  />
                )}
                <span className="relative z-10">Home Feast Menu</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("hightea")}
                className={`relative px-5 py-2.5 rounded-full text-[14px] font-medium cursor-pointer transition-colors ${
                  activeTab === "hightea"
                    ? "text-[#F2E9D8]"
                    : "bg-white text-[#292725]/70 border border-[#292725]/12"
                }`}
              >
                {activeTab === "hightea" && (
                  <motion.span
                    layoutId="kuchKhaasMenuTab"
                    className="absolute inset-0 rounded-full bg-[#243D35]"
                  />
                )}
                <span className="relative z-10">High Tea & Street Food</span>
              </button>
            </div>
          </div>

          <div className="space-y-12">
            {(activeTab === "feast"
              ? KUCH_KHAAS_DATA.mainMenuCategories
              : KUCH_KHAAS_DATA.highTeaMenuCategories
            ).map((cat, idx) => (
              <div key={idx} className="space-y-5">
                <div className="border-b border-[#292725]/12 pb-3 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="text-[22px] sm:text-[26px] font-medium tracking-[-0.02em]">
                      {cat.title}
                    </h3>
                    {cat.subtitle && (
                      <p className="text-[14px] text-[#292725]/70 mt-0.5">
                        {cat.subtitle}
                      </p>
                    )}
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#D4A94D] shrink-0">
                    {cat.items.length} items
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {cat.items.map((item, i) => (
                    <div
                      key={i}
                      className="rounded-[18px] bg-white p-5 border border-[#292725]/8 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <h4 className="text-[17px] font-medium text-[#292725]">
                          {item.name}
                        </h4>
                        <p className="mt-1.5 text-[14px] text-[#292725]/70 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-[#292725]/8 font-mono text-[10px] uppercase tracking-[0.08em] text-[#D4A94D]">
                        Freshly Prepared by Hand
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHAT TO EXPECT */}
      <section className="py-16 sm:py-24 border-t border-[#292725]/12">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-[36px] sm:text-[46px] font-medium tracking-[-0.035em]">
              What to <span className="font-editorial text-[#8D3038]">expect.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {KUCH_KHAAS_EXTRA.whatToExpect.map((step) => (
              <div
                key={step.step}
                className="rounded-[22px] bg-white p-7 border border-[#292725]/10 space-y-3"
              >
                <span className="font-mono text-[12px] font-medium text-[#D4A94D]">
                  {step.step}
                </span>
                <h3 className="text-[20px] font-medium text-[#292725]">
                  {step.title}
                </h3>
                <p className="text-[14px] text-[#292725]/70 leading-[1.6]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
