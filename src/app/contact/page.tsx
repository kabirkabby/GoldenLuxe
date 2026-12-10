"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Check, Clock, Headphones, Mail } from "lucide-react";
import { ORYVIA_BRAND } from "@/data/oryvia";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";
import { OryviaButton } from "@/components/oryvia/OryviaButton";
import { CircularSeal } from "@/components/oryvia/CircularSeal";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    destination: "",
    dates: "",
    travelers: "",
    journeyType: "Adventure",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f1eee6] text-[#121a16] pt-32 sm:pt-40 pb-20">
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <EyebrowPill variant="sage">LET’S PLAN SOMETHING GREAT</EyebrowPill>

            <BlurRevealText
              plain="Tell us where you want to go."
              italic="We’ll help you figure out the rest."
              as="h1"
              className="text-[40px] sm:text-[52px] font-medium leading-[1.04] tracking-[-0.04em] text-[#121a16]"
            />

            <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.55]">
              Whether you already know your destination or simply know you want to
              escape, we’re here to help.
            </p>

            {/* Info Rows */}
            <div className="pt-2 divide-y divide-[#121a16]/12 border-y border-[#121a16]/12">
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#cdd7c2] text-[#1d3a2d] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
                    EMAIL
                  </span>
                </div>
                <a
                  href={`mailto:${ORYVIA_BRAND.email}`}
                  className="text-[16px] font-medium text-[#121a16] border-b border-[#ee6a3c] pb-0.5 hover:text-[#ee6a3c] transition-colors"
                >
                  {ORYVIA_BRAND.email}
                </a>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#cdd7c2] text-[#1d3a2d] flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
                    SUPPORT
                  </span>
                </div>
                <span className="text-[16px] font-medium text-[#121a16]">
                  Available 24/7
                </span>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#cdd7c2] text-[#1d3a2d] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
                    RESPONSE TIME
                  </span>
                </div>
                <span className="text-[16px] font-medium text-[#121a16]">
                  Within 24 hours
                </span>
              </div>
            </div>

            {/* Bottom Photo with Rotating Seal */}
            <div className="relative pt-4">
              <div className="relative h-56 w-full rounded-[22px] overflow-hidden bg-[#1d3a2d] shadow-md">
                <Image
                  src="https://framerusercontent.com/images/go51FhHlF0jVzx4d4Bw69P3jtOU.jpg?width=1400&height=933"
                  alt="Planning a meaningful trip with map and camera"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-5 -right-3">
                <CircularSeal
                  text="ORYVIA • CURATED JOURNEYS • SINCE 2019 • "
                  variant="ember"
                  size={96}
                />
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#faf8f3] p-6 sm:p-10 border border-[#121a16]/8 shadow-[0_14px_44px_rgba(18,26,22,0.06)]">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <span className="w-14 h-14 rounded-full bg-[#1d3a2d] text-[#faf8f3] mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#ee6a3c]" />
                  </span>
                  <h2 className="text-[30px] font-medium tracking-[-0.03em]">
                    Journey Request Received
                  </h2>
                  <p className="text-[16px] text-[#666b64] max-w-md mx-auto leading-[1.55]">
                    Thank you, {formState.fullName || "traveler"}. An ORYVIA curator
                    will reach out within 24 hours with a tailored route.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#ee6a3c] underline cursor-pointer"
                  >
                    Send another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="text-[26px] font-medium tracking-[-0.025em]">
                      Journey Request
                    </h2>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#ee6a3c]">
                      FORM · 01
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                        FULL NAME
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState({ ...formState, fullName: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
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
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                      DESTINATION
                    </label>
                    <input
                      type="text"
                      placeholder="Where would you like to go?"
                      value={formState.destination}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          destination: e.target.value,
                        })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                        TRAVEL DATES
                      </label>
                      <input
                        type="text"
                        placeholder="dd/mm/yyyy"
                        value={formState.dates}
                        onChange={(e) =>
                          setFormState({ ...formState, dates: e.target.value })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                        TRAVELERS
                      </label>
                      <input
                        type="text"
                        placeholder="Number of travelers"
                        value={formState.travelers}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            travelers: e.target.value,
                          })
                        }
                        className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                      JOURNEY TYPE
                    </label>
                    <select
                      value={formState.journeyType}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          journeyType: e.target.value,
                        })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] focus:border-[#1d3a2d] focus:outline-none"
                    >
                      <option value="Adventure">Adventure</option>
                      <option value="Relaxation">Relaxation</option>
                      <option value="Culture">Culture</option>
                      <option value="Nature">Nature</option>
                      <option value="Custom">Custom</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64] mb-2">
                      MESSAGE
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your ideal journey."
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#f1eee6] border border-[#121a16]/10 px-4 py-3 text-[15px] text-[#121a16] placeholder:text-[#a3a69e] focus:border-[#1d3a2d] focus:outline-none"
                    />
                  </div>

                  <OryviaButton
                    type="submit"
                    variant="pine"
                    iconType="send"
                    className="w-full"
                  >
                    Start Planning
                  </OryviaButton>

                  <p className="text-center text-[13px] text-[#666b64]">
                    We reply within 24 hours. No spam, ever.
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
