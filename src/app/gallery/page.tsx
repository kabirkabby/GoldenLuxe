"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Compass, X } from "lucide-react";
import {
  GOLDEN_LUXE_GALLERY,
  GoldenLuxeGalleryCategory,
  GoldenLuxeGalleryItem,
} from "@/data/goldenLuxeGallery";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";
import { BlurRevealText } from "@/components/oryvia/BlurRevealText";

const GALLERY_FILTERS: ("All Moments" | GoldenLuxeGalleryCategory)[] = [
  "All Moments",
  "Sacred Heritage",
  "Kuch Khaas",
  "Old City Flavors",
  "Guest Moments",
  "Rural Punjab",
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<
    "All Moments" | GoldenLuxeGalleryCategory
  >("All Moments");
  const [activePhoto, setActivePhoto] =
    useState<GoldenLuxeGalleryItem | null>(null);

  const items =
    filter === "All Moments"
      ? GOLDEN_LUXE_GALLERY
      : GOLDEN_LUXE_GALLERY.filter((item) => item.category === filter);

  return (
    <div className="bg-[#f1eee6] text-[#160d0f]">
      {/* Deep Maroon Rounded Hero */}
      <section className="p-2.5 sm:p-4">
        <div className="rounded-[28px] bg-[#4a0d16] text-[#faf8f3] px-6 sm:px-12 lg:px-16 pt-32 sm:pt-40 pb-14 sm:pb-18">
          <div className="max-w-[1120px] mx-auto space-y-6">
            <EyebrowPill variant="dark">THE GOLDEN LUXE GALLERY</EyebrowPill>
            <BlurRevealText
              plain="Moments worth"
              italic="keeping."
              as="h1"
              immediate
              italicClassName="text-[#debf85]"
              className="text-[44px] sm:text-[66px] lg:text-[78px] font-medium leading-[1.02] tracking-[-0.045em] text-[#faf8f3]"
            />

            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <p className="text-[16px] sm:text-[18px] text-[#faf8f3]/78 max-w-md leading-[1.55]">
                Sacred dawn reflections, Kuch Khaas family feasts, old-city
                culinary lanes, and warm guest moments across Amritsar.
              </p>
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#faf8f3]/10 border border-[#debf85]/25 font-mono text-[11px] uppercase tracking-[0.08em] text-[#faf8f3] w-fit shrink-0">
                <Compass className="w-3.5 h-3.5 text-[#debf85]" />
                <span>GOLDEN LUXE / GALLERY</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar & Photo Grid */}
      <section className="py-14 sm:py-22">
        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {GALLERY_FILTERS.map((cat) => {
              const isActive = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2 rounded-full text-[14px] font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#faf8f3]"
                      : "text-[#665c58] hover:text-[#160d0f] bg-[#faf8f3] border border-[#4a0d16]/12"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#4a0d16]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5"
          >
            {items.map((item) => {
              const heightClass =
                item.aspect === "tall"
                  ? "h-[380px]"
                  : item.aspect === "wide"
                    ? "h-[260px]"
                    : "h-[310px]";
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setActivePhoto(item)}
                  className={`relative break-inside-avoid rounded-[20px] overflow-hidden bg-[#4a0d16] group cursor-pointer shadow-sm hover:shadow-xl transition-shadow ${heightClass}`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(22,13,15,0.08) 40%, rgba(22,13,15,0.75) 100%)",
                    }}
                  />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#160d0f]/55 backdrop-blur-md border border-[#debf85]/25 font-mono text-[10px] uppercase tracking-[0.08em] text-[#debf85]">
                    {item.category}
                  </span>
                  <div className="absolute bottom-4 left-4 right-4 text-[#faf8f3]">
                    <div className="text-[17px] font-medium leading-tight">
                      {item.title}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#faf8f3]/75 mt-1">
                      {item.location}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            className="fixed inset-0 z-50 bg-[#160d0f]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-[24px] overflow-hidden bg-[#4a0d16] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#160d0f]/60 text-[#faf8f3] hover:bg-gold-gradient flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative h-[400px] sm:h-[580px] w-full">
                <Image
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 flex items-center justify-between text-[#faf8f3]">
                <div>
                  <h3 className="text-[20px] font-medium">{activePhoto.title}</h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#debf85] mt-0.5">
                    {activePhoto.location}
                  </p>
                </div>
                <EyebrowPill variant="dark">{activePhoto.category}</EyebrowPill>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
