"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { OryviaButton } from "./OryviaButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Our Tours", href: "/tours" },
  { label: "Fleet", href: "/fleet" },
  { label: "Kuch Khaas", href: "/kuch-khaas" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

export function OryviaNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-2.5 sm:pt-4 pointer-events-none">
      <div className="max-w-[1100px] mx-auto pointer-events-auto">
        <div className="flex items-center justify-between gap-2.5 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/95 backdrop-blur-xl border border-[#171411]/10 shadow-[0_8px_30px_rgba(23,20,17,0.08)]">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center pl-1 pr-2 py-0.5 shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <Image
              src="/images/brand/golden-luxe-logo.png"
              alt="Golden Luxe Tours"
              width={240}
              height={68}
              priority
              unoptimized
              className="h-8 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Center Nav */}
          <nav
            className="hidden lg:flex items-center gap-4 xl:gap-5"
            aria-label="Primary"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? "text-[#620003]"
                      : "text-[#171411]/65 hover:text-[#171411]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:block shrink-0">
            <OryviaButton href="/contact" variant="obsidian" compact>
              Plan Your Journey
            </OryviaButton>
          </div>

          {/* Mobile/Tablet Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#171411]/5 border border-[#171411]/15 text-[#171411] flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span
              className={`w-4 h-[1.5px] bg-[#171411] transition-transform duration-200 ${
                mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#171411] transition-transform duration-200 ${
                mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="lg:hidden mt-2.5 p-5 rounded-[24px] bg-white/98 backdrop-blur-xl border border-[#171411]/10 shadow-2xl space-y-4"
            >
              <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
                {NAV_LINKS.map((item) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`px-3 py-2.5 rounded-xl text-[16px] font-medium transition-colors ${
                        isActive
                          ? "bg-[#FDFBF9] text-[#620003]"
                          : "text-[#171411]/70 hover:text-[#171411]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="pt-2 border-t border-[#171411]/10">
                <OryviaButton
                  href="/contact"
                  variant="obsidian"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Plan Your Journey
                </OryviaButton>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
