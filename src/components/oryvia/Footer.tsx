"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Pause, Play } from "lucide-react";
import { ORYVIA_BRAND, ORYVIA_MARQUEE_DESTINATIONS } from "@/data/oryvia";
import { PlaneSvg } from "./OryviaButton";
import { CircularSeal } from "./CircularSeal";

export function OryviaFooter() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#1d3a2d] text-[#faf8f3] rounded-t-[28px] overflow-hidden mt-12">
      {/* Top Destination Marquee */}
      <div
        className={`marquee-wrapper relative border-b border-[#faf8f3]/15 py-5 sm:py-6 overflow-hidden ${
          marqueePaused ? "marquee-paused" : ""
        }`}
      >
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {ORYVIA_MARQUEE_DESTINATIONS.map((dest) => (
                <div
                  key={`${dup}-${dest}`}
                  className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10"
                >
                  <span className="font-editorial text-[24px] sm:text-[30px] text-[#faf8f3] tracking-[-0.01em] whitespace-nowrap">
                    {dest}
                  </span>
                  <PlaneSvg className="w-4 h-4 text-[#ee6a3c] shrink-0 rotate-12" />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Accessible Pause Control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setMarqueePaused((p) => !p)}
          aria-label={
            marqueePaused
              ? "Play destination marquee"
              : "Pause destination marquee"
          }
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#1d3a2d]/90 border border-[#faf8f3]/20 text-[#faf8f3]/75 hover:text-[#faf8f3] flex items-center justify-center backdrop-blur-sm opacity-75 hover:opacity-100 transition-opacity cursor-pointer"
        >
          {marqueePaused ? (
            <Play className="w-3.5 h-3.5" />
          ) : (
            <Pause className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1120px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left Brand Block */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <span className="w-9 h-9 rounded-xl bg-[#ee6a3c] text-[#faf8f3] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                <Compass className="w-5 h-5" />
              </span>
              <span className="text-[18px] font-medium tracking-[0.14em] uppercase text-[#faf8f3]">
                {ORYVIA_BRAND.name}
              </span>
            </Link>

            <p className="text-[22px] sm:text-[25px] font-medium tracking-[-0.02em] leading-[1.3] text-[#faf8f3] max-w-xs">
              {ORYVIA_BRAND.tagline}
            </p>

            <div className="space-y-1 text-[14px]">
              <a
                href={`mailto:${ORYVIA_BRAND.email}`}
                className="block text-[#faf8f3]/80 hover:text-[#ee6a3c] transition-colors"
              >
                {ORYVIA_BRAND.email}
              </a>
              <p className="text-[#a3a69e]">{ORYVIA_BRAND.supportLine}</p>
            </div>

            <div className="pt-2">
              <CircularSeal
                text="ORYVIA • CURATED JOURNEYS • SINCE 2019 • "
                variant="ember"
                size={110}
                centerIcon="plane"
              />
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Explore */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#ee6a3c]">
                Explore
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link
                    href="/"
                    className="text-[#faf8f3]/85 hover:text-[#ee6a3c] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journeys"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Journeys
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/journal"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#ee6a3c]">
                Company
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link
                    href="/about"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#guides"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Our Guides
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#faq"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Follow */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#ee6a3c]">
                Follow
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Pinterest
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#ee6a3c]">
                Legal
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link
                    href="/privacy"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-[#faf8f3]/70 hover:text-[#ee6a3c] transition-colors"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="pt-14 sm:pt-18 pb-4 select-none overflow-hidden text-center">
          <div className="font-bold tracking-[-0.04em] leading-[0.82] text-[#faf8f3]/92 text-[clamp(4.4rem,19.5vw,16.8rem)]">
            ORYVIA
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-6 border-t border-[#faf8f3]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#faf8f3]/65">
          <div>{ORYVIA_BRAND.copyright}</div>
          <div className="font-mono text-[11px] tracking-[0.1em] text-[#faf8f3]/55">
            {ORYVIA_BRAND.coordinates}
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#faf8f3]/80 hover:text-[#ee6a3c] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
