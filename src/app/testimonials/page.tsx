"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight, Ship } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

type FilterType = "All" | "Shipowners" | "Seafarers";

export default function TestimonialsPage() {
  const [filter, setFilter] = useState<FilterType>("All");

  const filtered = TESTIMONIALS.filter((t) => {
    if (filter === "Shipowners") return t.type === "shipowner";
    if (filter === "Seafarers") return t.type === "seafarer";
    return true;
  });

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Photo Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-36 pb-20 text-white">
        <img
          src="/images/rak-tanker-solomon.jpg"
          alt="Oil Tanker Fleet"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span>4.9 / 5.0 Client &amp; Crew Rating</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Client &amp; Seafarer <span className="text-amber-400">Testimonials</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            96% seafarer retention and zero PSC crewing deficiencies across managed fleets.
          </p>
        </div>
      </section>

      {/* Filter + Visual Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
            Verified Reviews
          </h2>
          <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-full p-1">
            {(["All", "Shipowners", "Seafarers"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  filter === f ? "bg-[#063B75] text-white" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:border-amber-400 transition-all flex flex-col"
            >
              <div className="relative h-40 w-full bg-[#061325]">
                <img
                  src={t.avatar}
                  alt={t.vesselContext}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  <Ship className="h-3.5 w-3.5 text-amber-400" />
                  {t.vesselContext}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-0.5 mb-3">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    &ldquo;{t.content}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.role} · {t.company}
                    </p>
                  </div>
                  <Quote className="h-5 w-5 text-amber-400 shrink-0" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-amber-500 text-[#061325] hover:bg-amber-400 transition-colors"
          >
            <span>Request Crew Shortlist</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
