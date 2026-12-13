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
      className="group relative flex flex-col bg-white rounded-[22px] p-3 border border-[#292725]/8 shadow-[0_8px_30px_rgba(41,39,37,0.04)] hover:shadow-[0_20px_48px_rgba(36,61,53,0.14)] transition-all duration-500"
    >
      {/* Top Photo Frame */}
      <Link
        href={`/tours/${tour.slug}`}
        className="relative block h-[290px] sm:h-[310px] w-full rounded-[16px] overflow-hidden bg-[#243D35]"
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
              "linear-gradient(180deg, rgba(23,20,17,0.14) 0%, rgba(23,20,17,0.04) 45%, rgba(23,20,17,0.72) 100%)",
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#292725]/55 backdrop-blur-md border border-[#D4A94D]/35 text-white">
            <PlaneSvg className="w-3.5 h-3.5 text-[#D4A94D]" />
            <span className="font-led text-[14px] leading-none tracking-[0.04em]">
              {shortCode}
            </span>
          </span>

          <span className="px-3 py-1.5 rounded-full bg-white text-[#292725] font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] leading-none shadow-xs">
            {tour.durationLabel}
          </span>
        </div>

        {/* Bottom Location Pin */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white text-xs font-medium tracking-[-0.01em] drop-shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-[#D4A94D] shrink-0" />
          <span>Amritsar, Punjab • {tour.category}</span>
        </div>
      </Link>

      {/* Ticket Perforation Line with Left/Right Punch-Out Notches */}
      <div className="relative my-3.5 px-2 flex items-center">
        <span
          className="absolute -left-5.5 w-5 h-5 rounded-full bg-[#F2E9D8] border-r border-[#292725]/10"
          aria-hidden="true"
        />
        <div className="w-full border-t border-dashed border-[#292725]/18" />
        <span
          className="absolute -right-5.5 w-5 h-5 rounded-full bg-[#F2E9D8] border-l border-[#292725]/10"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Details */}
      <div className="px-2 pb-1.5 pt-0.5 flex flex-col justify-between flex-1">
        <div>
          <Link href={`/tours/${tour.slug}`}>
            <h3 className="text-[20px] sm:text-[21px] font-medium text-[#292725] tracking-[-0.015em] leading-[1.28] group-hover:text-[#243D35] transition-colors line-clamp-2">
              {tour.title}
            </h3>
          </Link>
          <p className="mt-2 text-[14px] text-[#5C5751] leading-[1.5] line-clamp-2">
            {tour.tagline}
          </p>
        </div>

        <div className="mt-5 pt-3 border-t border-[#292725]/8 flex items-center justify-between gap-2">
          <Link
            href={`/tours/${tour.slug}`}
            className="text-[14px] font-medium text-[#243D35] tracking-[-0.01em] group-hover:text-[#D4A94D] transition-colors"
          >
            View Itinerary
          </Link>

          <Link
            href={`/tours/${tour.slug}`}
            aria-label={`View itinerary for ${tour.title}`}
            className="w-10 h-10 rounded-xl bg-[#243D35] group-hover:bg-[#D4A94D] text-white group-hover:text-[#292725] flex items-center justify-center transition-all duration-300 shrink-0"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
