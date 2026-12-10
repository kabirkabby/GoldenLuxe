import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { GOLDEN_LUXE_JOURNAL } from "@/data/goldenLuxeJournal";
import { AccentLink } from "@/components/oryvia/AccentLink";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";

export function generateStaticParams() {
  return GOLDEN_LUXE_JOURNAL.map((post) => ({
    slug: post.slug,
  }));
}

async function JournalArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = GOLDEN_LUXE_JOURNAL.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-[#f1eee6] text-[#160d0f] pt-32 sm:pt-36 pb-20">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <AccentLink href="/journal">Back to the Journal</AccentLink>
        </div>

        <div className="flex items-center gap-3">
          <EyebrowPill variant="champagne">{post.category}</EyebrowPill>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58]">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-[36px] sm:text-[52px] font-medium leading-[1.06] tracking-[-0.04em]">
          {post.title}
        </h1>

        <p className="text-[18px] sm:text-[20px] text-[#665c58] leading-[1.5]">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-4 pt-2 border-t border-[#4a0d16]/12 font-mono text-[11px] uppercase tracking-[0.08em] text-[#665c58]">
          <span className="text-[#4a0d16] font-medium">{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>

        <div className="relative h-[300px] sm:h-[440px] w-full rounded-[24px] overflow-hidden bg-[#4a0d16] shadow-lg">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 780px"
            className="object-cover"
          />
        </div>

        <p className="text-[18px] sm:text-[20px] font-medium leading-[1.55] text-[#160d0f]">
          {post.intro}
        </p>

        <div className="space-y-9 pt-4">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] text-[#4a0d16]">
                {section.heading}
              </h2>
              <p className="text-[16px] sm:text-[17px] text-[#665c58] leading-[1.7]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f1eee6]" />}>
      <JournalArticleContent params={params} />
    </Suspense>
  );
}
