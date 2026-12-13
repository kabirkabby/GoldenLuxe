import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, Clock, MapPin, Minus } from "lucide-react";
import { TOURS_DATA } from "@/data/tours";
import { AccentLink } from "@/components/oryvia/AccentLink";
import { JourneyCard } from "@/components/oryvia/JourneyCard";
import { TourEnquiryCard } from "./TourEnquiryCard";

export function generateStaticParams() {
  return TOURS_DATA.map((tour) => ({
    slug: tour.slug,
  }));
}

async function TourDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tourIndex = TOURS_DATA.findIndex((t) => t.slug === slug);
  const tour = tourIndex >= 0 ? TOURS_DATA[tourIndex] : undefined;

  if (!tour) {
    notFound();
  }

  const shortCode = `ATQ-${String(tourIndex + 1).padStart(2, "0")}`;
  const related = TOURS_DATA.filter((t) => t.slug !== tour.slug).slice(0, 3);

  return (
    <div className="bg-[#FDFBF9] text-[#171411]">
      {/* Full-Width Mobile / Rounded Desktop Hero Banner */}
      <section className="p-0 sm:p-4">
        <div className="relative min-h-[460px] sm:min-h-[540px] rounded-none sm:rounded-[28px] overflow-hidden bg-[#171411] flex flex-col justify-end px-5 sm:px-12 lg:px-16 pb-10 sm:pb-14 pt-32">
          <Image
            src={tour.heroImage}
            alt={tour.title}
            fill
            priority
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.22) 45%, rgba(0,0,0,0.82) 100%)",
            }}
          />

          <div className="relative z-10 max-w-[1160px] mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <h1 className="text-[36px] sm:text-[54px] lg:text-[66px] font-medium leading-[1.03] tracking-[-0.04em] text-[#FDFBF9]">
                {tour.title}
              </h1>
              <p className="text-[16px] sm:text-[18px] text-[#FDFBF9]/86 max-w-2xl leading-[1.5]">
                {tour.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#620003]/55 backdrop-blur-md border border-[#DAB46D]/30 font-mono text-[11px] uppercase tracking-[0.08em] text-[#FDFBF9]">
                <Clock className="w-3.5 h-3.5 text-[#DAB46D]" />
                <span>{tour.durationLabel}</span>
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#620003]/55 backdrop-blur-md border border-[#DAB46D]/30 font-mono text-[11px] uppercase tracking-[0.08em] text-[#FDFBF9]">
                <MapPin className="w-3.5 h-3.5 text-[#DAB46D]" />
                <span>AMRITSAR</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Boarding Pass Enquiry Form */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Full Itinerary & Details */}
          <div className="lg:col-span-7 space-y-14">
            {/* Overview */}
            <div className="space-y-5">
              <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.03em] text-[#171411]">
                Journey <span className="font-editorial text-[#620003]">overview.</span>
              </h2>
              <p className="text-[18px] sm:text-[20px] font-medium text-[#171411] leading-[1.48] tracking-[-0.015em]">
                {tour.overview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-[18px] bg-white p-5 border border-[#171411]/10">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#9C752A]">
                    BEST FOR
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium text-[#171411]">
                    {tour.bestFor}
                  </div>
                </div>
                <div className="rounded-[18px] bg-white p-5 border border-[#171411]/10">
                  <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#9C752A]">
                    TRAVEL PACE
                  </div>
                  <div className="mt-1.5 text-[15px] font-medium text-[#171411]">
                    {tour.pace} • 100% Private Chauffeur
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="pt-10 border-t border-[#171411]/12 space-y-5">
              <h2 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[#171411]">
                Signature <span className="font-editorial text-[#620003]">highlights.</span>
              </h2>
              <div className="space-y-3">
                {tour.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-[16px] bg-white px-5 py-4 border border-[#171411]/8 flex items-start gap-3.5"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#FDFBF9] text-[#620003] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[15px] sm:text-[16px] text-[#171411] leading-[1.5]">
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Day-by-Day Itinerary */}
            <div className="pt-10 border-t border-[#171411]/12 space-y-6">
              <h2 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[#171411]">
                Day-by-day <span className="font-editorial text-[#620003]">itinerary.</span>
              </h2>
              <div className="space-y-6">
                {tour.days.map((day) => (
                  <div
                    key={day.dayNumber}
                    className="rounded-[22px] bg-white p-6 sm:p-7 border border-[#171411]/10 space-y-5"
                  >
                    <div className="flex flex-wrap items-baseline gap-3 pb-4 border-b border-dashed border-[#171411]/15">
                      <span className="px-3 py-1 rounded-full bg-[#620003] text-[#DAB46D] font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
                        Day {String(day.dayNumber).padStart(2, "0")}
                      </span>
                      <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-[#171411]">
                        {day.title}
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {day.phases.map((phase, pIdx) => (
                        <div key={pIdx} className="space-y-1">
                          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#9C752A]">
                            {phase.period}
                          </div>
                          <p className="text-[15px] text-[#171411]/70 leading-[1.6]">
                            {phase.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {day.insiderTip && (
                      <div className="rounded-xl bg-[#FDFBF9]/65 border border-[#620003]/15 px-4 py-3 text-[13px] text-[#171411] leading-relaxed">
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#620003] font-semibold mr-2">
                          CONCIERGE TIP:
                        </span>
                        {day.insiderTip}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="pt-10 border-t border-[#171411]/12 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-[22px] bg-white p-6 border border-[#171411]/10 space-y-4">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#620003]">
                  WHAT’S INCLUDED
                </div>
                <ul className="space-y-2.5 text-[14px] text-[#171411]/70">
                  {tour.inclusions.map((inc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#9C752A] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[22px] bg-white p-6 border border-[#171411]/10 space-y-4">
                <div className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#171411]/70">
                  NOT INCLUDED
                </div>
                <ul className="space-y-2.5 text-[14px] text-[#171411]/70">
                  {tour.exclusions.map((exc, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Minus className="w-4 h-4 text-[#171411]/50 shrink-0 mt-0.5" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tour Gallery */}
            {tour.gallery.length > 0 && (
              <div className="pt-10 border-t border-[#171411]/12 space-y-5">
                <h2 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-[#171411]">
                  Visual <span className="font-editorial text-[#620003]">preview.</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {tour.gallery.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="relative h-48 rounded-[16px] overflow-hidden bg-[#620003]"
                    >
                      <Image
                        src={imgUrl}
                        alt={`${tour.title} view ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Boarding Pass with Enquiry Form */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28">
            <TourEnquiryCard
              code={shortCode}
              tourTitle={tour.title}
              durationLabel={tour.durationLabel}
              category={tour.category}
              pickupDrop={tour.pickupDrop}
            />
          </aside>
        </div>
      </section>

      {/* Related Itineraries */}
      <section className="py-14 sm:py-20 border-t border-[#171411]/12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-[32px] sm:text-[42px] font-medium tracking-[-0.035em] text-[#171411]">
              More{" "}
              <span className="font-editorial text-[#9C752A]">itineraries</span>{" "}
              to explore.
            </h2>
            <AccentLink href="/tours">All Tours</AccentLink>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((t, idx) => (
              <JourneyCard key={t.id} tour={t} index={idx} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FDFBF9]" />}>
      <TourDetailContent params={params} />
    </Suspense>
  );
}
