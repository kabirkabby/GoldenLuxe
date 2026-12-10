import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { ORYVIA_JOURNAL } from "@/data/oryvia";
import { AccentLink } from "@/components/oryvia/AccentLink";
import { EyebrowPill } from "@/components/oryvia/EyebrowPill";

export function generateStaticParams() {
  return ORYVIA_JOURNAL.map((post) => ({
    slug: post.slug,
  }));
}

async function JournalArticleContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = ORYVIA_JOURNAL.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="bg-[#f1eee6] text-[#121a16] pt-32 sm:pt-36 pb-20">
      <div className="max-w-[780px] mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <AccentLink href="/journal">Back to the Journal</AccentLink>
        </div>

        <div className="flex items-center gap-3">
          <EyebrowPill variant="sage">{post.category}</EyebrowPill>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
            <Clock className="w-3.5 h-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-[40px] sm:text-[56px] font-medium leading-[1.05] tracking-[-0.04em]">
          {post.title}
        </h1>

        <p className="text-[19px] sm:text-[21px] text-[#666b64] leading-[1.5]">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-4 pt-2 border-t border-[#121a16]/12 font-mono text-[11px] uppercase tracking-[0.08em] text-[#666b64]">
          <span className="text-[#121a16] font-medium">{post.author}</span>
          <span>·</span>
          <span>{post.date}</span>
        </div>

        <div className="relative h-[300px] sm:h-[440px] w-full rounded-[24px] overflow-hidden bg-[#1d3a2d] shadow-lg">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 780px"
            className="object-cover"
          />
        </div>

        <p className="text-[18px] sm:text-[20px] font-medium leading-[1.55] text-[#121a16]">
          {post.intro}
        </p>

        <div className="space-y-9 pt-4">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.025em] text-[#121a16]">
                {section.heading}
              </h2>
              <p className="text-[16px] sm:text-[17px] text-[#666b64] leading-[1.7]">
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
