import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

export const metadata: Metadata = {
  title: "Maritime Insights & Technical Articles | RAK Ship Management",
  description:
    "Practical maritime guidance on STCW compliance, MLC 2006, flag state endorsements, and merchant navy careers.",
};

export default function BlogIndexPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Photo Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-36 pb-20 text-white">
        <img
          src="/images/rak-hero-ship.jpg"
          alt="Maritime Fleet Operations"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <BookOpen className="h-4 w-4" />
            <span>Maritime Insights</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Guidance From the <span className="text-amber-400">Crewing Desk</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Practical guides on STCW standards, flag endorsements, compliance, and sea careers.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-white rounded-3xl overflow-hidden flex flex-col justify-between border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-xl transition-all group"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block relative aspect-[16/10] w-full overflow-hidden bg-[#061325]"
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 pb-0 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px] uppercase font-bold">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading text-lg font-bold text-slate-900 group-hover:text-[#063B75] transition-colors leading-snug line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">{post.date}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-600 hover:text-[#063B75]"
                >
                  <span>Read</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
