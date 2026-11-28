import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  Clock,
  Calendar,
  User,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  ArrowRight,
  Tag,
} from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";
import { COMPANY } from "@/data/company";
import SocialShare from "@/components/blog/SocialShare";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${COMPANY.name} Maritime Insights`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | ${COMPANY.name}`,
      description: post.excerpt,
      type: "article",
    },
  };
}

/** Extract a short heading from the first few words of a paragraph */
function extractHeading(paragraph: string): string {
  // If paragraph starts with a numbered heading pattern like "1. Some Title:"
  const numberedMatch = paragraph.match(/^(\d+\.\s.+?)[:—]/);
  if (numberedMatch) return numberedMatch[1].trim();

  // If paragraph has a colon-separated heading
  const colonMatch = paragraph.match(/^(.{10,60}):/);
  if (colonMatch) return colonMatch[1].trim();

  // Fall back to first N words
  return paragraph.split(" ").slice(0, 7).join(" ") + "…";
}

export default function BlogPostDetailPage({ params }: Props) {
  const post = BLOG_POSTS.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  // Build ToC entries from paragraph headings (skip first paragraph = intro)
  const tocEntries = post.content.slice(1).map((para, idx) => ({
    id: `section-${idx + 2}`,
    label: extractHeading(para),
  }));

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* ── Article Hero ── */}
      <section
        className="pt-28 pb-12 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-72 h-72 rounded-full border border-white/30" />
          <div className="absolute -bottom-20 -left-10 w-96 h-96 rounded-full border border-white/20" />
        </div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/60 font-mono font-medium mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/blog" className="hover:text-white transition-colors">
              Maritime Insights
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="text-amber-300 font-bold truncate max-w-xs">{post.title}</span>
          </nav>

          {/* Category + meta */}
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8A83E]/20 border border-[#E8A83E]/40 text-[#E8A83E] text-xs font-mono font-bold uppercase tracking-wider">
              <Tag className="h-3 w-3" />
              {post.category}
            </span>
            <div className="flex items-center gap-1.5 text-white/60 text-xs font-mono">
              <Clock className="h-3.5 w-3.5" />
              <span>{post.readTime}</span>
            </div>
            <span className="text-white/30">|</span>
            <div className="flex items-center gap-1.5 text-white/60 text-xs font-mono">
              <Calendar className="h-3.5 w-3.5" />
              <span>{post.date}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6 max-w-3xl">
            {post.title}
          </h1>

          {/* Author */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-full bg-[#E8A83E]/20 border border-[#E8A83E]/30 text-[#E8A83E]">
              <User className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">{post.author}</p>
              <p className="text-xs text-white/60 font-mono">{post.authorRole}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Back to Insights + Social Share bar ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#063B75] hover:text-amber-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Maritime Insights
          </Link>
          <SocialShare title={post.title} slug={post.slug} />
        </div>
      </div>

      {/* ── Main Article Layout: Content + ToC Sidebar ── */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Article body */}
          <article className="flex-1 min-w-0">
            {/* Cover Image */}
            <div className="mb-8 rounded-2xl overflow-hidden aspect-[16/9] bg-[#061325] shadow-md">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Lead excerpt */}
            <div className="p-6 rounded-2xl bg-amber-50/80 border-l-4 border-l-[#E8A83E] border border-amber-200 mb-8 shadow-sm">
              <p className="text-sm sm:text-base text-slate-800 leading-relaxed italic font-normal">
                &ldquo;{post.excerpt}&rdquo;
              </p>
            </div>

            {/* Body paragraphs */}
            <div className="prose-custom space-y-6">
              {post.content.map((para, idx) => (
                <p
                  key={idx}
                  id={idx === 0 ? "section-1" : `section-${idx + 1}`}
                  className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal scroll-mt-28"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Article footer */}
            <div className="mt-12 pt-8 border-t border-slate-200">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#063B75] hover:text-amber-700 transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Return to Maritime Guidance Index
                </Link>
                <SocialShare title={post.title} slug={post.slug} />
              </div>
            </div>

            {/* ── Author Bio Card ── */}
            <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md flex flex-col sm:flex-row gap-5 items-start">
              <div className="p-4 rounded-full bg-[#EAF5FC] border border-[#075DA8]/20 text-[#063B75] shrink-0">
                <User className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <div>
                  <p className="font-heading text-base font-extrabold text-slate-900">
                    {post.author}
                  </p>
                  <p className="text-xs font-mono font-bold text-[#075DA8] uppercase tracking-wider">
                    {post.authorRole}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Content published by {COMPANY.name}'s specialist maritime desk. All articles are
                  reviewed by active marine professionals and reflect current regulatory standards,
                  industry practices, and operational realities in global shipping.
                </p>
                <div className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8A83E] hover:text-amber-700 transition-colors"
                  >
                    Contact this desk <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </article>

          {/* ── Sidebar: ToC (desktop) ── */}
          <aside className="hidden lg:block w-72 shrink-0">
            <div className="sticky top-28 space-y-6">
              {/* Table of contents */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h3 className="font-heading text-xs font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-[#063B75]" />
                  In This Article
                </h3>
                <ul className="space-y-2">
                  <li>
                    <a
                      href="#section-1"
                      className="block text-xs text-slate-600 hover:text-[#063B75] transition-colors leading-relaxed py-1 border-l-2 border-transparent hover:border-[#E8A83E] pl-3"
                    >
                      Introduction
                    </a>
                  </li>
                  {tocEntries.map((entry, idx) => (
                    <li key={idx}>
                      <a
                        href={`#${entry.id}`}
                        className="block text-xs text-slate-600 hover:text-[#063B75] transition-colors leading-relaxed py-1 border-l-2 border-transparent hover:border-[#E8A83E] pl-3"
                      >
                        {entry.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA card */}
              <div
                className="rounded-2xl p-6 text-white space-y-4"
                style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
              >
                <p className="font-heading text-sm font-bold leading-snug">
                  Need expert crew or fleet support?
                </p>
                <p className="text-xs text-white/70 leading-relaxed">
                  Our operations desk responds within 2 hours on working days.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8A83E] hover:text-amber-300 transition-colors"
                >
                  Get in Touch <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* ── Related Articles ── */}
      {related.length > 0 && (
        <section className="bg-white border-t border-slate-200 py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-8">
              Related Maritime Insights
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="group block bg-slate-50 hover:bg-[#EAF5FC] rounded-2xl p-6 border border-slate-200 hover:border-[#075DA8]/30 shadow-sm hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono uppercase text-[#075DA8] bg-[#EAF5FC] border border-[#075DA8]/20 px-2.5 py-0.5 rounded-full font-bold">
                      {r.category}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">{r.readTime}</span>
                  </div>
                  <h4 className="font-heading text-sm font-bold text-slate-900 group-hover:text-[#063B75] leading-snug transition-colors">
                    {r.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{r.excerpt}</p>
                  <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8A83E] group-hover:gap-2 transition-all">
                    Read Article <ArrowRight className="h-3 w-3" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Final CTA ── */}
      <section
        className="py-14 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8A83E]/20 border border-[#E8A83E]/40 text-[#E8A83E] text-xs font-mono font-bold uppercase tracking-wider mb-5">
            Maritime Expertise
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white mb-4">
            Speak to Our Maritime Specialists
          </h2>
          <p className="text-white/70 text-sm max-w-lg mx-auto mb-8 leading-relaxed">
            {COMPANY.name} provides crew management, technical oversight, and vessel compliance
            services to owners worldwide. Contact us for a consultation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full text-sm font-bold bg-[#E8A83E] text-[#063B75] hover:bg-amber-400 transition-colors shadow-lg flex items-center gap-2"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 transition-colors backdrop-blur-sm"
            >
              More Insights
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
