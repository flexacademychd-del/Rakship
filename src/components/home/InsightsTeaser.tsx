import Link from "next/link";
import { BLOG_POSTS } from "@/data/blogPosts";

const categoryColors: Record<string, string> = {
  "Career Guidance": "bg-blue-50 text-blue-700 border-blue-200",
  "Maritime Compliance": "bg-amber-50 text-amber-700 border-amber-200",
  "Operations & Logistics": "bg-green-50 text-green-700 border-green-200",
  "Crew Management": "bg-purple-50 text-purple-700 border-purple-200",
  "Maritime Standards": "bg-sky-50 text-sky-700 border-sky-200",
  "Shipowner Guidance": "bg-orange-50 text-orange-700 border-orange-200",
};

function truncate(text: string, maxLen = 120): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).replace(/\s+\S*$/, "") + "…";
}

export default function InsightsTeaser() {
  const posts = BLOG_POSTS.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#E8A83E] font-sans mb-3">
              Maritime Insights
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
              Latest Maritime Insights
            </h2>
          </div>
          <Link
            href="/blog"
            className="flex-shrink-0 inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#063B75] hover:text-[#E8A83E] transition-colors"
          >
            View All Insights
            <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => {
            const badgeClass = categoryColors[post.category] ?? "bg-slate-100 text-slate-600 border-slate-200";
            return (
              <article
                key={post.slug}
                className="flex flex-col rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden bg-white"
              >
                {/* Category badge area */}
                <div className="px-6 pt-6">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded border font-sans ${badgeClass}`}>
                    {post.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 px-6 pt-3 pb-5 flex flex-col gap-3">
                  <h3 className="font-heading font-bold text-base text-slate-900 leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="font-sans text-sm text-slate-500 leading-relaxed">
                    {truncate(post.excerpt, 115)}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-2 mt-auto pt-2 border-t border-slate-100">
                    <div className="flex-1 min-w-0">
                      <span className="block font-sans text-xs font-semibold text-slate-700 truncate">
                        {post.author}
                      </span>
                      <span className="block font-sans text-xs text-slate-400">
                        {post.date} · {post.readTime}
                      </span>
                    </div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex-shrink-0 font-sans text-xs font-semibold text-[#063B75] hover:text-[#E8A83E] transition-colors"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
