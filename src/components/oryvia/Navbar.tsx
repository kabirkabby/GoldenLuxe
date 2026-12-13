"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Compass } from "lucide-react";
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
    <header className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1100px] mx-auto pointer-events-auto">
        <div className="flex items-center justify-between gap-2.5 px-3 sm:px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-xl border border-[#292725]/10 shadow-[0_8px_30px_rgba(41,39,37,0.08)]">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 pl-1 pr-2 py-0.5 group shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span className="w-8 h-8 rounded-lg bg-[#243D35] text-[#D4A94D] flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
              <Compass className="w-4 h-4" />
            </span>
            <span className="text-[14px] sm:text-[15px] font-medium tracking-[0.12em] uppercase text-[#292725] whitespace-nowrap">
              GOLDEN LUXE
            </span>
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
                      ? "text-[#243D35]"
                      : "text-[#292725]/65 hover:text-[#292725]"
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
            className="lg:hidden w-10 h-10 rounded-xl bg-[#243D35] text-[#F2E9D8] flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span
              className={`w-4 h-[1.5px] bg-[#faf8f3] transition-transform duration-200 ${
                mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`w-4 h-[1.5px] bg-[#D4A94D] transition-transform duration-200 ${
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
              className="lg:hidden mt-2.5 p-5 rounded-[24px] bg-white/98 backdrop-blur-xl border border-[#292725]/10 shadow-2xl space-y-4"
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
                          ? "bg-[#F2E9D8] text-[#243D35]"
                          : "text-[#292725]/70 hover:text-[#292725]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="pt-2 border-t border-[#292725]/10">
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
