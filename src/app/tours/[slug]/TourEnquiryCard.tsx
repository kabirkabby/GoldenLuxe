"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { PlaneSvg } from "@/components/oryvia/OryviaButton";

interface TourEnquiryCardProps {
  code: string;
  tourTitle: string;
  durationLabel: string;
  category: string;
  pickupDrop: string;
}

function WhatsAppIconSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.125 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.438-.531.078-1.203.109-1.938-.125-.453-.141-1.047-.344-1.781-.672-3.109-1.359-5.141-4.516-5.297-4.719-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.812-.391.203 0 .406 0 .578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.312.531-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.312.828 1.375 1.781 2.219 1.219 1.094 2.25 1.438 2.562 1.594.312.156.5.125.688-.078.188-.203.797-.922 1.016-1.234.219-.312.422-.266.703-.156.281.109 1.812.859 2.125 1.016.312.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
}

export function TourEnquiryCard({
  code,
  tourTitle,
  durationLabel,
  category,
  pickupDrop,
}: TourEnquiryCardProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `*TOUR INQUIRY - GOLDEN LUXE TOURS*
------------------------------------
*Itinerary:* ${tourTitle} (${durationLabel})
*Name:* ${name || "Not provided"}
*Phone:* ${phone || "Not provided"}
*Email:* ${email || "Not provided"}
------------------------------------
Hello! I would like to inquire about availability and a custom quote for this tour.`;

    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank");
    setSent(true);
  };

  const renderFormBody = (lightPopup = false) =>
    sent ? (
      <div className="py-5 text-center space-y-3">
        <span className="w-11 h-11 rounded-full bg-[#DAB46D] text-[#171411] mx-auto flex items-center justify-center">
          <Check className="w-5 h-5" />
        </span>
        <p className={`text-[16px] font-medium ${lightPopup ? "text-[#171411]" : ""}`}>
          Inquiry Ready on WhatsApp
        </p>
        <p className={`text-[13px] ${lightPopup ? "text-[#171411]/70" : "text-[#FDFBF9]/75"}`}>
          Our Amritsar concierge will respond promptly with your customized
          private quote.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className={`font-mono text-[10px] uppercase tracking-[0.08em] underline cursor-pointer ${
            lightPopup ? "text-[#620003]" : "text-[#DAB46D]"
          }`}
        >
          Send another inquiry
        </button>
      </div>
    ) : (
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div
          className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
            lightPopup ? "text-[#9C752A]" : "text-[#DAB46D]"
          }`}
        >
          QUICK CONCIERGE ENQUIRY
        </div>

        <div>
          <label
            className={`block font-mono text-[10px] uppercase tracking-[0.08em] mb-1.5 ${
              lightPopup ? "text-[#171411]/70" : "text-[#FDFBF9]/75"
            }`}
          >
            Name
          </label>
          <input
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`w-full bg-white px-3.5 py-2.5 text-[14px] text-[#171411] placeholder:text-[#171411]/45 focus:outline-none ${
              lightPopup
                ? "rounded-lg border border-[#171411]/20 focus:border-[#171411]"
                : "rounded-xl border border-white/80 focus:border-[#DAB46D]"
            }`}
          />
        </div>

        <div>
          <label
            className={`block font-mono text-[10px] uppercase tracking-[0.08em] mb-1.5 ${
              lightPopup ? "text-[#171411]/70" : "text-[#FDFBF9]/75"
            }`}
          >
            Phone Number
          </label>
          <input
            type="tel"
            required
            placeholder="+91 / +44 / +1..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`w-full bg-white px-3.5 py-2.5 text-[14px] text-[#171411] placeholder:text-[#171411]/45 focus:outline-none ${
              lightPopup
                ? "rounded-lg border border-[#171411]/20 focus:border-[#171411]"
                : "rounded-xl border border-white/80 focus:border-[#DAB46D]"
            }`}
          />
        </div>

        <div>
          <label
            className={`block font-mono text-[10px] uppercase tracking-[0.08em] mb-1.5 ${
              lightPopup ? "text-[#171411]/70" : "text-[#FDFBF9]/75"
            }`}
          >
            Email Address
          </label>
          <input
            type="email"
            required
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full bg-white px-3.5 py-2.5 text-[14px] text-[#171411] placeholder:text-[#171411]/45 focus:outline-none ${
              lightPopup
                ? "rounded-lg border border-[#171411]/20 focus:border-[#171411]"
                : "rounded-xl border border-white/80 focus:border-[#DAB46D]"
            }`}
          />
        </div>

        <button
          type="submit"
          className={`w-full mt-2 inline-flex items-center justify-between gap-3 pl-5 pr-2 py-2 font-medium text-[14px] sm:text-[15px] tracking-[-0.01em] transition-all duration-300 shadow-md cursor-pointer group ${
            lightPopup
              ? "rounded-xl bg-[#171411] hover:bg-[#620003] text-white"
              : "rounded-2xl bg-[#DAB46D] hover:bg-[#c8a258] text-[#171411]"
          }`}
        >
          <span>Inquire via WhatsApp</span>
          <span className="flex items-center gap-2.5">
            <span
              className={`h-6 border-l border-dashed ${
                lightPopup ? "border-white/25" : "border-[#171411]/25"
              }`}
            />
            <span
              className={`w-9 h-9 flex items-center justify-center group-hover:scale-105 transition-transform ${
                lightPopup
                  ? "rounded-lg bg-white/10 text-[#25D366]"
                  : "rounded-xl bg-[#620003] text-[#25D366]"
              }`}
            >
              <WhatsAppIconSvg className="w-4 h-4" />
            </span>
          </span>
        </button>
      </form>
    );

  return (
    <>
      <div className="rounded-[24px] bg-[#620003] text-[#FDFBF9] p-6 sm:p-8 shadow-2xl space-y-5 border border-[#DAB46D]/22">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#DAB46D]">
            BOARDING PASS
          </span>
          <PlaneSvg className="w-4 h-4 text-[#DAB46D]" />
        </div>

        <div className="font-led text-[42px] sm:text-[50px] leading-none tracking-[0.04em] text-[#FDFBF9]">
          {code}
        </div>

        <div className="border-t border-dashed border-[#DAB46D]/22" />

        <div className="divide-y divide-[#DAB46D]/14 text-[14px]">
          <div className="py-2.5 flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/70">
              Duration
            </span>
            <span className="font-medium text-right">{durationLabel}</span>
          </div>
          <div className="py-2.5 flex items-center justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/70">
              Category
            </span>
            <span className="font-medium text-right">{category}</span>
          </div>
          <div className="py-2.5 flex items-start justify-between gap-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#DAB46D]/70 shrink-0 pt-0.5">
              Pickup
            </span>
            <span className="font-normal text-right text-[13px] text-[#FDFBF9]/85">
              {pickupDrop}
            </span>
          </div>
        </div>

        <div className="border-t border-dashed border-[#DAB46D]/22 pt-4">
          {renderFormBody(false)}
        </div>
      </div>

      {/* Mobile Floating Bottom Enquire Now Bar (White + Black Text) */}
      <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 rounded-xl bg-white border border-[#171411]/12 px-4 py-2.5 shadow-[0_12px_36px_rgba(23,20,17,0.16)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#171411]/65">
            {code} · {durationLabel}
          </div>
          <div className="text-[13px] font-medium text-[#171411] truncate">
            {tourTitle}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="shrink-0 rounded-lg bg-[#DAB46D] hover:bg-[#c8a258] text-[#171411] font-medium text-[13px] px-4 py-2 active:scale-95 transition-all cursor-pointer"
        >
          Enquire Now
        </button>
      </div>

      {/* Mobile White Enquire Popup Modal (Reduced Border Radius) */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
            className="lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-xl bg-white text-[#171411] p-5 shadow-2xl border border-[#171411]/12 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close enquiry form"
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-[#171411]/8 text-[#171411] hover:bg-[#171411]/15 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="mb-4 pr-8">
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9C752A]">
                  {code} · {durationLabel}
                </span>
                <h3 className="mt-1 text-[18px] font-medium text-[#171411] leading-snug">
                  {tourTitle}
                </h3>
              </div>

              {renderFormBody(true)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
