"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Clock, Headphones, Mail } from "lucide-react";
import { HERO_CONTENT } from "@/data/siteContent";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { OryviaButton } from "@/components/oryvia/OryviaButton";
import { CircularSeal } from "@/components/oryvia/CircularSeal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    fullName: "",
    phone: "",
    email: "",
    travelDates: "",
    travelers: "",
    interest: HERO_CONTENT.interestOptions[0],
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `*NEW CONCIERGE REQUEST - GOLDEN LUXE TOURS*
----------------------------------------
*Name:* ${formState.fullName || "Not provided"}
*Phone:* ${formState.phone || "Not provided"}
*Email:* ${formState.email || "Not provided"}
*Interested In:* ${formState.interest}
*Travel Dates:* ${formState.travelDates || "Flexible"}
*Travelers:* ${formState.travelers || "Not specified"}
*Notes:* ${formState.message || "None"}
----------------------------------------
Hello! I would like to plan a private journey in Amritsar.`;

    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f1eee6] text-[#160d0f] pt-32 sm:pt-40 pb-20">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <EyebrowPill variant="champagne">
              PLAN YOUR AMRITSAR JOURNEY
            </EyebrowPill>

            <BlurRevealText
              plain="Tell us how you want to travel."
              italic="We’ll craft the rest."
              as="h1"
              className="text-[38px] sm:text-[50px] font-medium leading-[1.04] tracking-[-0.04em] text-[#160d0f]"
            />

            <p className="text-[16px] sm:text-[17px] text-[#665c58] leading-[1.55]">
              Whether you are traveling with elderly parents, visiting from
              abroad, or reserving a seat at Kuch Khaas, our Amritsar concierge
              is ready to assist.
            </p>

            {/* Info Rows */}
            <div className="pt-2 divide-y divide-[#4a0d16]/12 border-y border-[#4a0d16]/12">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#ede3cf] text-[#4a0d16] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58]">
                    EMAIL
                  </span>
                </div>
                <a
                  href="mailto:hello@goldenluxetours.com"
                  className="text-[15px] sm:text-[16px] font-medium text-[#160d0f] border-b border-[#9b7746] pb-0.5 hover:text-[#4a0d16] transition-colors"
                >
                  hello@goldenluxetours.com
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#ede3cf] text-[#4a0d16] flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58]">
                    ASSISTANCE
                  </span>
                </div>
                <span className="text-[15px] sm:text-[16px] font-medium text-[#160d0f]">
                  English & Punjabi • 24/7
                </span>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#ede3cf] text-[#4a0d16] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58]">
                    RESPONSE TIME
                  </span>
                </div>
                <span className="text-[15px] sm:text-[16px] font-medium text-[#160d0f]">
                  Within 24 hours
                </span>
              </div>
            </div>

            {/* Bottom Photo with Rotating Seal */}
            <div className="relative pt-4">
              <div className="relative h-56 w-full rounded-[22px] overflow-hidden bg-[#4a0d16] shadow-md">
                <Image
                  src="/images/tours/itinerary-06.jpg"
                  alt="Old City Amritsar Food & Heritage Walk"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-5 -right-3">
                <CircularSeal
                  text="GOLDEN LUXE • AMRITSAR • SINCE 2018 • "
                  variant="gold"
                  size={96}
                />
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#faf8f3] p-6 sm:p-10 border border-[#4a0d16]/10 shadow-[0_14px_44px_rgba(22,13,15,0.06)]">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <span className="w-14 h-14 rounded-full bg-[#4a0d16] text-[#debf85] mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </span>
                  <h2 className="text-[30px] font-medium tracking-[-0.03em]">
                    Concierge Request Opened in WhatsApp
                  </h2>
                  <p className="text-[16px] text-[#665c58] max-w-md mx-auto leading-[1.55]">
                    Thank you, {formState.fullName || "guest"}. Our Amritsar
                    specialist will reply shortly with a tailored private quote.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#614929] underline cursor-pointer"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-[26px] font-medium tracking-[-0.025em]">
                      Concierge Enquiry
                    </h2>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#614929]">
                      FORM · 01
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Gurpreet Singh"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                        PHONE / WHATSAPP
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 / +44 / +1..."
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                      INTERESTED IN
                    </label>
                    <select
                      value={formState.interest}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          interest: e.target.value,
                        })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] focus:border-[#4a0d16] focus:outline-none"
                    >
                      {HERO_CONTENT.interestOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                        TRAVEL DATES
                      </label>
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        value={formState.travelDates}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            travelDates: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                        TRAVELERS
                      </label>
                      <input
                        type="text"
                        placeholder="Number of guests"
                        value={formState.travelers}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            travelers: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58] mb-2">
                      SPECIAL REQUESTS / PACING NOTES
                    </label>
                    <textarea
                      rows={4}
                      placeholder="e.g. Traveling with elderly parents, airport pickup, Kuch Khaas dining..."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#4a0d16]/12 px-4 py-3 text-[15px] text-[#160d0f] placeholder:text-[#a39790] focus:border-[#4a0d16] focus:outline-none"
                    />
                  </div>

                  <OryviaButton
                    type="submit"
                    variant="maroon"
                    iconType="send"
                    className="w-full"
                  >
                    Inquire via WhatsApp
                  </OryviaButton>

                  <p className="text-center text-[13px] text-[#665c58]">
                    Transparent private quotes • Zero spam, ever.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
