import React from "react";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { AccentLink } from "@/components/oryvia/AccentLink";

export default function PrivacyPage() {
  return (
    <div className="bg-[#f1eee6] text-[#160d0f] pt-36 pb-24">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-8">
        <EyebrowPill variant="champagne">LEGAL</EyebrowPill>
        <h1 className="text-[42px] sm:text-[56px] font-medium leading-[1.04] tracking-[-0.04em]">
          Privacy Policy
        </h1>
        <p className="text-[17px] text-[#665c58] leading-[1.65]">
          Golden Luxe Tours respects your privacy and collects only the
          information required to plan and coordinate your private Amritsar
          journey. We never sell or share personal inquiry details with
          unrelated third parties.
        </p>
        <p className="text-[17px] text-[#665c58] leading-[1.65]">
          Questions regarding your data can be sent directly to{" "}
          <span className="text-[#4a0d16] font-medium">
            hello@goldenluxetours.com
          </span>
          .
        </p>
        <AccentLink href="/">Return Home</AccentLink>
      </div>
    </div>
  );
}
