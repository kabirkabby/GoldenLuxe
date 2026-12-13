import React from "react";
import { AccentLink } from "@/components/oryvia/AccentLink";

export default function TermsPage() {
  return (
    <div className="bg-[#FDFBF9] text-[#171411] pt-36 pb-24">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-8">
        <h1 className="text-[42px] sm:text-[56px] font-medium leading-[1.04] tracking-[-0.04em]">
          Terms of Service
        </h1>
        <p className="text-[17px] text-[#171411]/70 leading-[1.65]">
          All private chauffeur itineraries and Kuch Khaas home dining sessions
          are confirmed upon written agreement of travel dates, vehicle tier,
          and pickup schedule. We accommodate flexible pacing and reasonable
          itinerary adjustments throughout your visit.
        </p>
        <AccentLink href="/">Return Home</AccentLink>
      </div>
    </div>
  );
}
