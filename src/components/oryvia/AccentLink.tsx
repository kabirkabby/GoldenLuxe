import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface AccentLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function AccentLink({ href, children, className = "" }: AccentLinkProps) {
  return (
    <Link
      href={href}
      className={`accent-underline group text-[15px] font-medium text-[#121a16] tracking-[-0.01em] ${className}`}
    >
      <span>{children}</span>
      <ArrowUpRight className="w-4 h-4 text-[#121a16] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
