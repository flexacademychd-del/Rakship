import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { 
  BookOpen, 
  Clock, 
  ArrowRight 
} from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export const metadata: Metadata = {
  title: "Maritime Insights & Technical Articles | RAK Ship Management",
  description:
    "Expert perspectives on STCW compliance, MLC 2006 shipowner obligations, flag state endorsements, merchant navy career pathways, and crew retention.",
};

export default function BlogIndexPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <BookOpen className="h-4 w-4" />
          <span>Technical Maritime Guidance</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Maritime Guidance, Written from the <span className="gradient-text-gold">Crewing Desk</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          Pragmatic analysis of regulatory compliance, flag administration procedures, vetting audits, and seafarer career milestones.
        </p>
      </section>

      {/* Featured Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl p-7 flex flex-col justify-between border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-slate-500 font-mono font-medium">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] uppercase font-bold">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="font-heading text-lg sm:text-xl font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              {/* Author & Footer Link */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-900">{post.author}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{post.authorRole}</p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="p-2.5 rounded-xl bg-slate-100 group-hover:bg-amber-600 group-hover:text-white text-slate-700 transition-all shadow-sm"
                  aria-label={`Read ${post.title}`}
                >
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Inquiry Form */}
      <OwnerInquiryForm />

    </div>
  );
}
