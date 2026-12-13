import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Compass } from "lucide-react";
import { GOLDEN_LUXE_JOURNAL } from "@/data/goldenLuxeJournal";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";

export default function JournalPage() {
  const featured =
    GOLDEN_LUXE_JOURNAL.find((p) => p.featured) ?? GOLDEN_LUXE_JOURNAL[0];
  const others = GOLDEN_LUXE_JOURNAL.filter((p) => p.id !== featured.id);

  return (
    <div className="bg-[#F2E9D8] text-[#292725]">
      {/* Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[460px] sm:min-h-[540px] rounded-[28px] overflow-hidden bg-[#243D35] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-12 sm:pb-16 flex flex-col justify-end">
          <Image
            src={featured.image}
            alt="Golden Luxe Journal"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(36,61,53,0.4) 0%, rgba(36,61,53,0.28) 45%, rgba(36,61,53,0.86) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full space-y-5">
            <BlurRevealText
              plain="Visit Amritsar. Feel its soul."
              italic="Bring back a story."
              as="h1"
              immediate
              italicClassName="text-[#D4A94D] block mt-1"
              className="text-[40px] sm:text-[62px] lg:text-[74px] font-medium leading-[1.02] tracking-[-0.045em] text-[#F2E9D8] max-w-4xl"
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
              <p className="text-[16px] sm:text-[18px] text-[#F2E9D8]/82 max-w-xl">
                Sacred etiquette guides, walled-city food notes, and practical
                planning stories for first-time visitors to Punjab.
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#243D35]/50 backdrop-blur-md border border-[#D4A94D]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#F2E9D8] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#D4A94D]" />
                <span>GOLDEN LUXE / JOURNAL</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#292725]/12 pb-6">
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.035em]">
              Featured <span className="font-editorial text-[#8D3038]">stories.</span>
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#292725]/70">
              {GOLDEN_LUXE_JOURNAL.length} AMRITSAR GUIDES
            </span>
          </div>

          {/* Featured Large Horizontal Card */}
          <Link
            href={`/journal/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[24px] bg-white p-4 sm:p-5 border border-[#292725]/10 shadow-sm hover:shadow-xl transition-all duration-500 items-center"
          >
            <div className="lg:col-span-7 relative h-[280px] sm:h-[360px] rounded-[18px] overflow-hidden bg-[#243D35]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="lg:col-span-5 p-2 sm:p-4 space-y-4">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em]">
                <span className="px-2.5 py-1 rounded-full bg-[#F2E9D8] text-[#8D3038]">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#292725]/70">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.03em] group-hover:text-[#8D3038]">
                {featured.title}
              </h3>
              <p className="text-[16px] text-[#292725]/70 leading-[1.55]">
                {featured.excerpt}
              </p>
              <div className="pt-2 inline-flex items-center gap-2.5 text-[15px] font-medium">
                <span>Read story</span>
                <span className="w-8 h-8 rounded-lg bg-[#243D35] text-[#D4A94D] flex items-center justify-center group-hover:bg-[#D4A94D] group-hover:text-[#F2E9D8] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>

          {/* 3-Column Rest */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((post) => (
              <Link
                key={post.id}
                href={`/journal/${post.slug}`}
                className="group rounded-[22px] bg-white p-3 border border-[#292725]/10 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 w-full rounded-[16px] overflow-hidden bg-[#243D35]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-3 pt-4 flex flex-col flex-1 justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#292725]/50">
                      <span className="text-[#D4A94D]">{post.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-medium tracking-[-0.015em] leading-[1.25] group-hover:text-[#8D3038]">
                      {post.title}
                    </h3>
                    <p className="text-[14px] text-[#292725]/70 line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="text-[13px] font-medium text-[#8D3038] inline-flex items-center gap-1">
                    <span>Read story</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
