"use client";

import React, { useState } from "react";
import { Star, Quote, Ship } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimonialsSlider() {
  const [activeTab, setActiveTab] = useState<"all" | "shipowner" | "seafarer">("all");

  const filtered = activeTab === "all" 
    ? TESTIMONIALS 
    : TESTIMONIALS.filter(t => t.type === activeTab);

  return (
    <section className="py-24 bg-white border-t border-slate-200 relative overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-800 uppercase tracking-wider mb-3">
            <span>Verified Industry Feedback</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Rated 5 Stars by <span className="gradient-text-gold">Owners, Managers &amp; Crew</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            The only review that counts in commercial shipping is a second contract. Here is what fleet directors and seasoned officers say about working with RAK Ship Management.
          </p>

          {/* Persona Filter Tabs */}
          <div className="mt-8 inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "all" ? "bg-amber-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              All Reviews ({TESTIMONIALS.length})
            </button>
            <button
              onClick={() => setActiveTab("shipowner")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "shipowner" ? "bg-amber-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Shipowners &amp; Fleet Directors
            </button>
            <button
              onClick={() => setActiveTab("seafarer")}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeTab === "seafarer" ? "bg-amber-600 text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Captains &amp; Chief Engineers
            </button>
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-7 flex flex-col justify-between hover:bg-white hover:border-amber-400 hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div>
                {/* Header: Rating & Type Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full border font-bold ${
                    t.type === "shipowner"
                      ? "bg-sky-50 text-sky-800 border-sky-300"
                      : "bg-emerald-50 text-emerald-800 border-emerald-300"
                  }`}>
                    {t.type === "shipowner" ? "Fleet Client" : "Verified Seafarer"}
                  </span>
                </div>

                {/* Vessel Context Pill */}
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500 mb-3 font-medium">
                  <Ship className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span className="line-clamp-1">{t.vesselContext}</span>
                </div>

                {/* Review Body */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal italic">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 mt-6 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{t.name}</h4>
                  <p className="text-[11px] text-slate-500 font-medium">{t.role}</p>
                  <p className="text-[10px] font-mono text-amber-700 font-semibold">{t.company}</p>
                </div>
                <div className="p-2 rounded-xl bg-slate-100 text-slate-400">
                  <Quote className="h-5 w-5 opacity-40" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
