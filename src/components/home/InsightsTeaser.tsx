import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogPosts";

const FEATURED_SLUGS = [
  "merchant-navy-career-path",
  "stcw-certification-explained",
  "how-to-choose-a-ship-manning-agency",
];

export default function InsightsTeaser() {
  const posts = FEATURED_SLUGS.map((slug) =>
    BLOG_POSTS.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">
              <span className="h-px w-7 bg-amber-500" />
              Insight
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
              Practical maritime guidance, not press releases
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Written by people who work the crewing desk — on documentation, compliance and careers at sea.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-[#063B75] hover:bg-[#063B75] hover:text-white transition-colors shrink-0"
          >
            <span>All articles</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <Link href={`/blog/${post.slug}`} className="relative aspect-[16/10] w-full overflow-hidden bg-[#061325] block">
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#063B75]">
                  {post.category}
                </span>
              </Link>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 leading-snug group-hover:text-[#063B75] transition-colors line-clamp-2">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="mt-auto pt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 hover:text-[#063B75] transition-colors"
                  >
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
