"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { OryviaJourney } from "@/data/oryvia";
import { PlaneSvg } from "./OryviaButton";

interface JourneyCardProps {
  journey: OryviaJourney;
  index?: number;
}

export function JourneyCard({ journey, index = 0 }: JourneyCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col bg-[#faf8f3] rounded-[22px] p-2.5 border border-[#121a16]/8 shadow-[0_8px_30px_rgba(18,26,22,0.04)] hover:shadow-[0_20px_48px_rgba(18,26,22,0.1)] transition-all duration-500"
    >
      {/* Top Photo Frame */}
      <Link
        href={`/journeys/${journey.slug}`}
        className="relative block h-[290px] sm:h-[300px] w-full rounded-[16px] overflow-hidden bg-[#1d3a2d]"
      >
        <Image
          src={journey.image}
          alt={`${journey.title} — ${journey.location}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(18,26,22,0.12) 0%, rgba(18,26,22,0.04) 45%, rgba(18,26,22,0.65) 100%)",
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#121a16]/28 backdrop-blur-md border border-[#faf8f3]/20 text-[#faf8f3]">
            <PlaneSvg className="w-3.5 h-3.5 text-[#faf8f3]/90" />
            <span className="font-led text-[14px] leading-none tracking-[0.04em]">
              {journey.code}
            </span>
          </span>

          <span className="px-3 py-1.5 rounded-full bg-[#faf8f3] text-[#121a16] font-mono text-[11px] font-medium uppercase tracking-[0.08em] leading-none shadow-xs">
            {journey.duration}
          </span>
        </div>

        {/* Bottom Location Pin */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-[#faf8f3] text-xs font-medium tracking-[-0.01em] drop-shadow-xs">
          <MapPin className="w-3.5 h-3.5 text-[#faf8f3]/90 shrink-0" />
          <span>{journey.location}</span>
        </div>
      </Link>

      {/* Ticket Perforation Line with Left/Right Punch-Out Notches */}
      <div className="relative my-3.5 px-2 flex items-center">
        <span
          className="absolute -left-5 w-5 h-5 rounded-full bg-[#f1eee6] border-r border-[#121a16]/10"
          aria-hidden="true"
        />
        <div className="w-full border-t border-dashed border-[#121a16]/22" />
        <span
          className="absolute -right-5 w-5 h-5 rounded-full bg-[#f1eee6] border-l border-[#121a16]/10"
          aria-hidden="true"
        />
      </div>

      {/* Bottom Details */}
      <div className="px-2 pb-2 pt-0.5 flex flex-col justify-between flex-1">
        <div>
          <Link href={`/journeys/${journey.slug}`}>
            <h3 className="text-[20px] font-medium text-[#121a16] tracking-[-0.015em] leading-[1.3] group-hover:text-[#1d3a2d] transition-colors">
              {journey.title}
            </h3>
          </Link>
          <p className="mt-1.5 text-[14px] text-[#666b64] leading-[1.5] line-clamp-2">
            {journey.tagline}
          </p>
        </div>

        <div className="mt-5 flex items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-[#a3a69e]">
              PER TRAVELER
            </div>
            <div className="mt-0.5 text-[17px] font-medium text-[#121a16] tracking-[-0.02em]">
              {journey.price}
            </div>
          </div>

          <Link
            href={`/journeys/${journey.slug}`}
            aria-label={`View ${journey.title}`}
            className="w-10 h-10 rounded-xl bg-[#1d3a2d] hover:bg-[#ee6a3c] text-[#faf8f3] flex items-center justify-center transition-colors duration-300 shrink-0"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
