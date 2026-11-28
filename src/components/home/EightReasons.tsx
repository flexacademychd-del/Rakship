"use client";

import React from "react";

const REASONS = [
  {
    badge: "MLC 2006",
    title: "Certified manning agency",
    desc: "Licensed and audited, operating to MLC 2006 and ISO 9001 process discipline.",
  },
  {
    badge: "100% verified",
    title: "Genuinely qualified crew",
    desc: "Certificates verified against issuing authorities and sea time reconciled against CDC entries.",
  },
  {
    badge: "20+ countries",
    title: "Worldwide deployment",
    desc: "Crew changes coordinated across Europe, the Gulf, Southeast Asia, the Far East and the Americas.",
  },
  {
    badge: "72 hours",
    title: "Fast, honest turnaround",
    desc: "Verified shortlists inside 72 hours for standard ranks — and realistic schedules for niche berths.",
  },
  {
    badge: "Ex-seagoing",
    title: "Experienced marine team",
    desc: "Desks run by professionals who have sailed the ranks they recruit for.",
  },
  {
    badge: "Always on",
    title: "24×7 duty support",
    desc: "A staffed line for vessels, masters, port agents and seafarer families around the clock.",
  },
  {
    badge: "₹0 Seafarer Fee",
    title: "Transparent zero-fee policy",
    desc: "Vessel particulars and contract terms disclosed upfront — seafarers never pay placement fees.",
  },
  {
    badge: "96% retention",
    title: "Compliance built in",
    desc: "Timely family allotments and Safe Manning verification keep crew returning contract after contract.",
  },
];

export default function EightReasons() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 items-start">
          {/* Left Sticky Column with Aerial Cargo Ship Photo */}
          <div className="lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-3">
              <span className="h-px w-7 bg-amber-500" />
              Why choose us
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Eight reasons owners keep coming back
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Manning is not hard to do badly. Doing it in a way that survives an
              audit, a port state inspection and a crew change in a difficult port
              is a different discipline.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-[#061325] shadow-lg aspect-[16/10]">
              <img
                src="/images/rak-terminal-bremerhaven.jpg"
                alt="Aerial view of container cargo ships at maritime terminal"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* Right 2-Column Clean Grid */}
          <div className="grid gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2">
            {REASONS.map((r) => (
              <div
                key={r.title}
                className="bg-white p-6 sm:p-7 transition-colors hover:bg-slate-50"
              >
                <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  {r.badge}
                </span>
                <h3 className="mt-3.5 font-heading text-lg font-bold text-slate-900">
                  {r.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
