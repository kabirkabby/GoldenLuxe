import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock, Compass } from "lucide-react";
import { ORYVIA_JOURNAL } from "@/data/oryvia";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";

export default function JournalPage() {
  const featured = ORYVIA_JOURNAL.find((p) => p.featured) ?? ORYVIA_JOURNAL[0];
  const others = ORYVIA_JOURNAL.filter((p) => p.id !== featured.id);

  return (
    <div className="bg-[#f1eee6] text-[#121a16]">
      {/* Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[460px] sm:min-h-[540px] rounded-[28px] overflow-hidden bg-[#1d3a2d] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-12 sm:pb-16 flex flex-col justify-end">
          <Image
            src={featured.image}
            alt="ORYVIA Journal"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,26,22,0.35) 0%, rgba(18,26,22,0.25) 45%, rgba(18,26,22,0.82) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full space-y-5">
            <EyebrowPill variant="glass">ORYVIA JOURNAL</EyebrowPill>
            <BlurRevealText
              plain="Go somewhere. Learn something. Bring back a story."
              as="h1"
              immediate
              className="text-[40px] sm:text-[62px] lg:text-[74px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3] max-w-4xl"
            />
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/80 max-w-xl">
                Travel guides, destination inspiration, practical tips, and stories
                from the road.
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121a16]/45 backdrop-blur-md border border-[#faf8f3]/20 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#ee6a3c]" />
                <span>ORYVIA / JOURNAL</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#121a16]/12 pb-6">
            <h2 className="text-[36px] sm:text-[48px] font-medium tracking-[-0.035em]">
              Featured <span className="font-editorial text-[#1d3a2d]">stories.</span>
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
              {ORYVIA_JOURNAL.length} STORIES · UPDATED WEEKLY
            </span>
          </div>

          {/* Featured Large Horizontal Card */}
          <Link
            href={`/journal/${featured.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-[24px] bg-[#faf8f3] p-4 sm:p-5 border border-[#121a16]/8 shadow-sm hover:shadow-xl transition-all duration-500 items-center"
          >
            <div className="lg:col-span-7 relative h-[280px] sm:h-[360px] rounded-[18px] overflow-hidden bg-[#1d3a2d]">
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
                <span className="px-2.5 py-1 rounded-full bg-[#cdd7c2] text-[#121a16]">
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#666b64]">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <h3 className="text-[28px] sm:text-[34px] font-medium leading-[1.15] tracking-[-0.03em] group-hover:text-[#1d3a2d]">
                {featured.title}
              </h3>
              <p className="text-[16px] text-[#666b64] leading-[1.55]">
                {featured.excerpt}
              </p>
              <div className="pt-2 inline-flex items-center gap-2.5 text-[15px] font-medium">
                <span>Read story</span>
                <span className="w-8 h-8 rounded-lg bg-[#1d3a2d] text-[#faf8f3] flex items-center justify-center group-hover:bg-[#ee6a3c] transition-colors">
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
                className="group rounded-[22px] bg-[#faf8f3] p-3 border border-[#121a16]/8 shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 w-full rounded-[16px] overflow-hidden bg-[#1d3a2d]">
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
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] text-[#a3a69e]">
                      <span className="text-[#ee6a3c]">{post.category}</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-[20px] font-medium tracking-[-0.015em] leading-[1.25] group-hover:text-[#1d3a2d]">
                      {post.title}
                    </h3>
                    <p className="text-[14px] text-[#666b64] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="text-[13px] font-medium text-[#121a16] inline-flex items-center gap-1">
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
