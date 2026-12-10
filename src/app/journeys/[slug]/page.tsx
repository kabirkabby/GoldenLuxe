import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
import { ORYVIA_JOURNEYS } from "@/data/oryvia";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { OryviaButton, PlaneSvg } from "@/components/oryvia/OryviaButton";
import { AccentLink } from "@/components/oryvia/AccentLink";
import { JourneyCard } from "@/components/oryvia/JourneyCard";

export function generateStaticParams() {
  return ORYVIA_JOURNEYS.map((journey) => ({
    slug: journey.slug,
  }));
}

async function JourneyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const journey = ORYVIA_JOURNEYS.find((j) => j.slug === slug);

  if (!journey) {
    notFound();
  }

  const related = ORYVIA_JOURNEYS.filter((j) => j.slug !== journey.slug).slice(
    0,
    3
  );

  return (
    <div className="bg-[#f1eee6] text-[#121a16]">
      {/* Rounded Full-Bleed Hero Banner */}
      <section className="p-2.5 sm:p-4">
        <div className="relative min-h-[460px] sm:min-h-[540px] rounded-[28px] overflow-hidden bg-[#1d3a2d] flex flex-col justify-end px-6 sm:px-12 lg:px-16 pb-10 sm:pb-14 pt-32">
          <Image
            src={journey.image}
            alt={journey.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(18,26,22,0.28) 0%, rgba(18,26,22,0.18) 45%, rgba(18,26,22,0.78) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1120px] mx-auto w-full flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-4">
              <EyebrowPill variant="glass">{journey.category}</EyebrowPill>
              <h1 className="text-[44px] sm:text-[68px] lg:text-[82px] font-medium leading-[0.98] tracking-[-0.045em] text-[#faf8f3]">
                {journey.title}
              </h1>
              <p className="text-[17px] sm:text-[19px] text-[#faf8f3]/85 max-w-xl leading-[1.5]">
                {journey.tagline}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121a16]/40 backdrop-blur-md border border-[#faf8f3]/20 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
              <MapPin className="w-3.5 h-3.5 text-[#ee6a3c]" />
              <span>{journey.location}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Boarding Pass */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-4">
              <EyebrowPill variant="sage">THE JOURNEY</EyebrowPill>
              <p className="text-[22px] sm:text-[26px] font-medium text-[#121a16] leading-[1.35] tracking-[-0.02em]">
                {journey.theJourney}
              </p>
            </div>

            <div className="pt-8 border-t border-[#121a16]/12 space-y-4">
              <EyebrowPill variant="sage">WHAT’S INCLUDED</EyebrowPill>
              <p className="text-[17px] sm:text-[18px] text-[#666b64] leading-[1.6]">
                {journey.whatsIncluded}
              </p>
            </div>

            <div className="pt-8 border-t border-[#121a16]/12 space-y-4">
              <EyebrowPill variant="sage">YOUR RHYTHM</EyebrowPill>
              <p className="text-[17px] sm:text-[18px] text-[#666b64] leading-[1.6]">
                {journey.yourRhythm}
              </p>
            </div>
          </div>

          {/* Right Sticky Boarding Pass */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-[24px] bg-[#1d3a2d] text-[#faf8f3] p-7 sm:p-8 shadow-2xl space-y-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#ee6a3c]">
                  BOARDING PASS
                </span>
                <PlaneSvg className="w-4 h-4 text-[#ee6a3c]" />
              </div>

              <div className="font-led text-[48px] sm:text-[56px] leading-none tracking-[0.04em]">
                {journey.code}
              </div>

              <div className="border-t border-dashed border-[#faf8f3]/20" />

              <div className="divide-y divide-[#faf8f3]/12 text-[15px]">
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                    Duration
                  </span>
                  <span className="font-medium">{journey.duration}</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                    Region
                  </span>
                  <span className="font-medium">{journey.location}</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                    Group
                  </span>
                  <span className="font-medium">{journey.groupSize}</span>
                </div>
                <div className="py-3 flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3]/55">
                    Season
                  </span>
                  <span className="font-medium">{journey.season}</span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#faf8f3]/20 pt-5 space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/55 block">
                    PER TRAVELER
                  </span>
                  <span className="text-[28px] font-medium tracking-[-0.03em]">
                    {journey.price}
                  </span>
                </div>

                <OryviaButton
                  href="/contact"
                  variant="ember"
                  className="w-full"
                >
                  Plan This Journey
                </OryviaButton>

                <p className="text-[12px] text-[#faf8f3]/65 leading-relaxed">
                  Private departures available. Free date changes up to 30 days
                  before you travel.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Journeys */}
      <section className="py-14 sm:py-20 border-t border-[#121a16]/12">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.035em] text-[#121a16]">
              More journeys <span className="font-editorial text-[#1d3a2d]">to love.</span>
            </h2>
            <AccentLink href="/journeys">All Journeys</AccentLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((j, idx) => (
              <JourneyCard key={j.id} journey={j} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function JourneyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f1eee6]" />}>
      <JourneyDetailContent params={params} />
    </Suspense>
  );
}
