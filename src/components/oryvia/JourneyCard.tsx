"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { TourItinerary } from "@/data/tours";
import { PlaneSvg } from "./OryviaButton";

interface JourneyCardProps {
  tour: TourItinerary;
  index?: number;
}

export function JourneyCard({ tour, index = 0 }: JourneyCardProps) {
  const shortCode = `ATQ-${String(index + 1).padStart(2, "0")}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-[#faf8f3] rounded-[22px] p-3 border border-[#160d0f]/8 shadow-[0_8px_30px_rgba(22,13,15,0.04)] hover:shadow-[0_20px_48px_rgba(74,13,22,0.12)] transition-all duration-500"
    >
      {/* Top Photo Frame */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative block h-[290px] sm:h-[310px] w-full rounded-[16px] overflow-hidden bg-[#4a0d16]"
      >
        <Image
          src={tour.heroImage}
          alt={tour.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(22,13,15,0.14) 0%, rgba(22,13,15,0.04) 45%, rgba(22,13,15,0.72) 100%)",
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#160d0f]/35 backdrop-blur-md border border-[#debf85]/30 text-[#faf8f3]">
            <PlaneSvg className="w-3.5 h-3.5 text-[#debf85]" />
            <span className="font-led text-[14px] leading-none tracking-[0.04em]">
              {shortCode}
            </span>
          </span>

          <span className="px-3 py-1.5 rounded-full bg-[#faf8f3] text-[#160d0f] font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] leading-none shadow-xs">
            {tour.durationLabel}
          </span>
        </div>

        {/* Bottom Location Pin */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[#faf8f3] text-xs font-medium tracking-[-0.01em] drop-shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-[#debf85] shrink-0" />
          <span>Amritsar, Punjab • {tour.category}</span>
        </div>
      </Link>

      {/* Ticket Perforation Line with Left/Right Punch-Out Notches */}
      <div className="relative my-3.5 px-2 flex items-center">
        <span
          className="absolute -left-5.5 w-5 h-5 rounded-full bg-[#f1eee6] border-r border-[#160d0f]/10"
          aria-hidden="true"
        />
        <div className="w-full border-t border-dashed border-[#160d0f]/20" />
        <span
          className="absolute -right-5.5 w-5 h-5 rounded-full bg-[#f1eee6] border-l border-[#160d0f]/10"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Details */}
      <div className="px-2 pb-1.5 pt-0.5 flex flex-col justify-between flex-1">
        <div>
          <Link href={`/tours/${tour.slug}`}>
            <h3 className="text-[20px] sm:text-[21px] font-medium text-[#160d0f] tracking-[-0.015em] leading-[1.28] group-hover:text-[#4a0d16] transition-colors line-clamp-2">
              {tour.title}
            </h3>
          </Link>
          <p className="mt-2 text-[14px] text-[#665c58] leading-[1.5] line-clamp-2">
            {tour.tagline}
          </p>
        </div>

        <div className="mt-5 pt-3 border-t border-[#160d0f]/8 flex items-center justify-between gap-2">
          <Link
            href={`/tours/${tour.slug}`}
            className="text-[14px] font-medium text-[#4a0d16] tracking-[-0.01em] group-hover:text-[#614929] transition-colors"
          >
            View Itinerary
          </Link>

          <Link
            href={`/tours/${tour.slug}`}
            aria-label={`View itinerary for ${tour.title}`}
            className="w-10 h-10 rounded-xl bg-[#4a0d16] group-hover:bg-gold-gradient text-[#faf8f3] flex items-center justify-center transition-all duration-300 shrink-0"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
