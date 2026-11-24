"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Quote, ArrowRight, Users, Ship, Award, Clock } from "lucide-react";
import { TESTIMONIALS, Testimonial } from "@/data/testimonials";

type FilterType = "All" | "Shipowners" | "Seafarers";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < rating ? "fill-amber-400 text-amber-400" : "fill-slate-200 text-slate-200"}`}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-amber-300 hover:shadow-md transition-all duration-300 p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between gap-2">
        <StarRating rating={t.rating} />
        <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full border ${t.type === "shipowner" ? "bg-[#063B75]/10 text-[#063B75] border-[#063B75]/20" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}>
          {t.type === "shipowner" ? "Shipowner" : "Seafarer"}
        </span>
      </div>
      <Quote className="h-6 w-6 text-amber-300 -mb-2" />
      <p className="text-sm text-slate-600 leading-7 flex-1">{t.content}</p>
      <div className="border-t border-slate-100 pt-4 space-y-1">
        <p className="font-bold text-slate-900 text-sm">{t.name}</p>
        <p className="text-xs text-slate-500">{t.role}</p>
        <p className="text-xs font-mono text-amber-700 font-semibold">{t.company}</p>
        <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
          <Ship className="h-3 w-3" /> {t.vesselContext}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsPage() {
  const [filter, setFilter] = useState<FilterType>("All");

  const featured = TESTIMONIALS.find((t) => t.type === "shipowner")!;

  const filtered = TESTIMONIALS.filter((t) => {
    if (filter === "Shipowners") return t.type === "shipowner";
    if (filter === "Seafarers") return t.type === "seafarer";
    return true;
  });

  const filters: FilterType[] = ["All", "Shipowners", "Seafarers"];

  return (
    <div className="pt-28 pb-16 bg-slate-50">

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 60%, #1689D5 100%)" }}
      >
        <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')] bg-repeat" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-mono font-bold uppercase tracking-wider mb-5">
            <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
            4.9 / 5.0 Average Rating
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight">
            Client &amp; Seafarer{" "}
            <span className="text-amber-300">Testimonials</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
            The true benchmark of maritime excellence is repeat business. Over 96% of our crew renew
            contracts, and our shipowners rely on us across their fleets.
          </p>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              { value: "96.4%", label: "Crew Retention Rate", icon: Users },
              { value: "0 PSC", label: "Crewing Detentions", icon: Award },
              { value: "≤ 72h", label: "Shortlist Turnaround", icon: Clock },
              { value: "100%", label: "Zero-Fee Compliance", icon: Ship },
            ].map(({ value, label, icon: Icon }) => (
              <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-4 text-center">
                <Icon className="h-5 w-5 text-amber-300 mx-auto mb-2" />
                <div className="text-2xl font-bold font-mono text-white">{value}</div>
                <div className="text-xs text-blue-100 mt-1 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Featured Testimonial */}
        <section className="mt-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-6">
            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
            Featured Client
          </div>
          <div
            className="rounded-3xl p-8 sm:p-12 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
          >
            <div className="absolute top-6 right-8 opacity-20">
              <Quote className="h-32 w-32 text-white" />
            </div>
            <div className="relative">
              <StarRating rating={featured.rating} />
              <blockquote className="mt-6 text-lg sm:text-xl text-white/90 leading-8 max-w-3xl font-normal italic">
                &ldquo;{featured.content}&rdquo;
              </blockquote>
              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-amber-400/30 border-2 border-amber-300/60 flex items-center justify-center text-amber-200 font-bold font-mono text-lg">
                  {featured.name.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-white text-base">{featured.name}</p>
                  <p className="text-blue-200 text-sm">{featured.role}</p>
                  <p className="text-amber-300 text-xs font-mono font-semibold">{featured.company}</p>
                </div>
                <div className="sm:ml-auto flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 border border-white/20">
                  <Ship className="h-3.5 w-3.5 text-amber-300" />
                  <span className="text-xs text-blue-100 font-mono">{featured.vesselContext}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              All Testimonials
            </h2>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl p-1 shadow-sm">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    filter === f
                      ? "bg-[#063B75] text-white shadow"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t) => (
              <TestimonialCard key={t.id} t={t} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-slate-400 text-sm">
              No testimonials found for this filter.
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="mt-20 rounded-3xl bg-white border border-slate-200 shadow-sm p-10 sm:p-14 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-5">
            <Award className="h-3.5 w-3.5" />
            Trusted Maritime Partner
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Work With a Trusted Maritime Partner
          </h2>
          <p className="mt-4 text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Join the growing list of fleet managers and seafarers who trust RAK Ship Management for
            reliable crew supply, technical management, and zero-fee placement.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-white text-sm shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ background: "linear-gradient(135deg, #063B75, #075DA8)" }}
            >
              Get in Touch
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-[#063B75] text-sm border-2 border-[#063B75]/20 bg-[#063B75]/5 hover:bg-[#063B75]/10 transition-all duration-300"
            >
              Seafarer Careers — Zero Fee
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}
