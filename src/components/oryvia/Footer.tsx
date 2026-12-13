"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Compass, Pause, Play } from "lucide-react";
import { PlaneSvg } from "./OryviaButton";
import { CircularSeal } from "./CircularSeal";

const MARQUEE_PLACES = [
  "Golden Temple",
  "Wagah Border",
  "Kuch Khaas",
  "Old City Food Walk",
  "Punjabi Village",
  "Tarn Taran Sahib",
  "Goindwal Sahib",
  "Partition Museum",
  "Jallianwala Bagh",
  "Gobindgarh Fort",
];

function WhatsAppSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.938-.125-.453-.141-1.047-.344-1.781-.672-3.109-1.359-5.141-4.516-5.297-4.719-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.812-.391.203 0 .406 0 .578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.312.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.312.828 1.375 1.781 2.219 1.219 1.094 2.25 1.438 2.562 1.594.312.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.312.422-.266.703-.156.281.109 1.812.859 2.125 1.016.312.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

function InstagramSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YouTubeSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function OryviaFooter() {
  const [marqueePaused, setMarqueePaused] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#243D35] text-[#F2E9D8] rounded-t-[28px] overflow-hidden mt-12">
      {/* Top Destination Marquee */}
      <div
        className={`marquee-wrapper relative border-b border-[#D4A94D]/22 py-5 sm:py-6 overflow-hidden ${
          marqueePaused ? "marquee-paused" : ""
        }`}
      >
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {MARQUEE_PLACES.map((dest) => (
                <div
                  key={`${dup}-${dest}`}
                  className="flex items-center gap-7 sm:gap-10 pr-7 sm:pr-10"
                >
                  <span className="font-editorial text-[24px] sm:text-[30px] text-[#faf8f3] tracking-[-0.01em] whitespace-nowrap">
                    {dest}
                  </span>
                  <PlaneSvg className="w-4 h-4 text-[#D4A94D] shrink-0 rotate-12" />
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
          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-[#292725]/85 border border-[#D4A94D]/30 text-[#F2E9D8]/85 hover:text-[#D4A94D] flex items-center justify-center backdrop-blur-sm opacity-80 hover:opacity-100 transition-opacity cursor-pointer"
        >
          {marqueePaused ? (
            <Play className="w-3.5 h-3.5" />
          ) : (
            <Pause className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Main Footer Grid */}
      <div className="max-w-[1160px] mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Left Brand Block */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <span className="w-9 h-9 rounded-xl bg-[#D4A94D] text-[#292725] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                <Compass className="w-5 h-5" />
              </span>
              <span className="text-[18px] font-medium tracking-[0.12em] uppercase text-[#faf8f3]">
                GOLDEN LUXE TOURS
              </span>
            </Link>

            <p className="text-[21px] sm:text-[24px] font-medium tracking-[-0.02em] leading-[1.3] text-[#faf8f3] max-w-sm">
              Private journeys & cultural concierge in Amritsar.
            </p>

            <div className="space-y-1.5 text-[14px]">
              <a
                href="mailto:hello@goldenluxetours.com"
                className="block text-[#F2E9D8]/85 hover:text-[#D4A94D] transition-colors"
              >
                hello@goldenluxetours.com
              </a>
              <p className="text-[#faf8f3]/65">
                Fluent English & Punjabi Concierge • Amritsar, Punjab
              </p>
            </div>

            {/* WhatsApp & Social Icons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://wa.me/?text=Hello%20Golden%20Luxe%20Tours,%20I%20would%20like%20to%20plan%20a%20private%20tour%20in%20Amritsar."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#F2E9D8]/10 hover:bg-[#D4A94D] hover:text-[#292725] text-[#F2E9D8] border border-[#D4A94D]/35 text-[13px] font-medium transition-all duration-300"
              >
                <WhatsAppSvg className="w-4 h-4 text-[#25D366]" />
                <span>WhatsApp Concierge</span>
              </a>

              <a
                href="https://www.instagram.com/goldenluxetours2026/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Golden Luxe Tours on Instagram"
                className="w-10 h-10 rounded-full bg-[#F2E9D8]/10 border border-[#D4A94D]/25 flex items-center justify-center text-[#F2E9D8]/85 hover:text-[#D4A94D] hover:border-[#D4A94D] transition-colors"
              >
                <InstagramSvg className="w-4 h-4" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Golden Luxe Tours on Facebook"
                className="w-10 h-10 rounded-full bg-[#F2E9D8]/10 border border-[#D4A94D]/25 flex items-center justify-center text-[#F2E9D8]/85 hover:text-[#D4A94D] hover:border-[#D4A94D] transition-colors"
              >
                <FacebookSvg className="w-4 h-4" />
              </a>

              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Golden Luxe Tours on YouTube"
                className="w-10 h-10 rounded-full bg-[#F2E9D8]/10 border border-[#D4A94D]/25 flex items-center justify-center text-[#F2E9D8]/85 hover:text-[#D4A94D] hover:border-[#D4A94D] transition-colors"
              >
                <YouTubeSvg className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <CircularSeal
                text="GOLDEN LUXE • AMRITSAR • SINCE 2018 • "
                variant="gold"
                size={106}
                centerIcon="plane"
              />
            </div>
          </div>

          {/* Right Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Explore */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#D4A94D]">
                Explore
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link href="/" className="text-[#F2E9D8]/85 hover:text-[#D4A94D] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/tours" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Tours
                  </Link>
                </li>
                <li>
                  <Link href="/kuch-khaas" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Kuch Khaas
                  </Link>
                </li>
                <li>
                  <Link href="/fleet" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Fleet
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#D4A94D]">
                Company
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link href="/about" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Plan Your Journey
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Follow */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#D4A94D]">
                Follow
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <a
                    href="https://www.instagram.com/goldenluxetours2026/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors"
                  >
                    YouTube
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="space-y-4">
              <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#D4A94D]">
                Legal
              </h4>
              <ul className="space-y-2.5 text-[15px]">
                <li>
                  <Link href="/privacy" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-[#F2E9D8]/75 hover:text-[#D4A94D] transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Monumental Display Wordmark */}
        <div className="pt-14 sm:pt-18 pb-4 select-none overflow-hidden text-center">
          <div className="font-bold tracking-[-0.04em] leading-[0.85] text-[#F2E9D8]/92 text-[clamp(3rem,12.5vw,10.5rem)] whitespace-nowrap">
            GOLDEN LUXE
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="pt-6 border-t border-[#D4A94D]/22 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#F2E9D8]/70">
          <div>© 2026 Golden Luxe Tours. All rights reserved.</div>
          <div className="font-mono text-[11px] tracking-[0.1em] text-[#D4A94D]/80">
            31.6340° N · 74.8723° E • AMRITSAR
          </div>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#F2E9D8]/85 hover:text-[#D4A94D] transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
