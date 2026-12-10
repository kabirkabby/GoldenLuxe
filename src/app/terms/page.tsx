import React from "react";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { AccentLink } from "@/components/oryvia/AccentLink";

export default function TermsPage() {
  return (
    <div className="bg-[#f1eee6] text-[#121a16] pt-36 pb-24">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-8">
        <EyebrowPill variant="sage">LEGAL</EyebrowPill>
        <h1 className="text-[42px] sm:text-[56px] font-medium leading-[1.04] tracking-[-0.04em]">
          Terms of Service
        </h1>
        <p className="text-[17px] text-[#666b64] leading-[1.65]">
          All bespoke and curated itineraries are confirmed upon written
          agreement of dates, accommodations, and local transport arrangements.
          Complimentary date adjustments are offered up to 30 days prior to
          departure where partner availability permits.
        </p>
        <AccentLink href="/">Return Home</AccentLink>
      </div>
    </div>
  );
}
