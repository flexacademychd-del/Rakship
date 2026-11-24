"use client";

import React from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Compass, 
  Anchor, 
  CheckCircle, 
  PhoneCall
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-28 pb-16 overflow-hidden bg-gradient-to-b from-slate-100 via-sky-50/30 to-slate-50">
      {/* Background Subtle Nautical Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-10%,rgba(217,119,6,0.08),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f050_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f050_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Regulatory Certification Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-xs text-slate-700">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-bold text-emerald-700">MLC 2006 &amp; ISO 9001:2015 Audited</span>
              <span className="text-slate-300">|</span>
              <span className="text-slate-600">STCW 2010 Manila Standard</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.14]">
              Certified Crew &amp; Manning Agency for{" "}
              <span className="gradient-text-gold">Global Shipping Fleets</span>
            </h1>

            {/* Subhead with crisp clarity */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              RAK Ship Management supplies verified STCW-certified officers, engineers, and ratings to shipowners, fleet managers, and offshore operators worldwide. Verified shortlists delivered inside <strong className="text-slate-900 font-bold">72 hours</strong> with zero recruitment fees to seafarers.
            </p>

            {/* Dual Pathway Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#request-crew"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider bg-amber-600 text-white shadow-lg shadow-amber-600/20 hover:bg-amber-700 hover:shadow-xl transition-all"
              >
                <span>Request Crew Shortlist</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <Link
                href="/careers"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-all hover:border-amber-500"
              >
                <Anchor className="h-4 w-4 text-[#0a2342]" />
                <span>Seafarer Career Portal</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  ₹0 Fee
                </span>
              </Link>
            </div>

            {/* Key Trust Checkmarks */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-700 text-left font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>100% Verified CoCs &amp; Sea-Time</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>72-Hour Rapid Shortlists</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-amber-600 shrink-0" />
                <span>24/7 Global Duty Desk</span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Maritime Operations Radar Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xl overflow-hidden">
              {/* Radar Grid Circles Background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-slate-100 rounded-full pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 border border-slate-100 rounded-full pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-slate-100 rounded-full pointer-events-none" />

              {/* Status Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-slate-100 text-[#0a2342] border border-slate-200">
                    <Compass className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                      Fleet Operations Desk
                    </h3>
                    <p className="text-[11px] text-slate-500 font-mono">Status: Ready for Deployment</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono font-bold">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>ONLINE</span>
                </div>
              </div>

              {/* Operations Metrics List */}
              <div className="py-6 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500">SHORTLIST VELOCITY</span>
                  <span className="text-amber-700 font-bold">≤ 72 HOURS</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500">SEAFARER RETENTION</span>
                  <span className="text-emerald-700 font-bold">96.4% RECURRENT</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500">FLAG REGISTRIES</span>
                  <span className="text-slate-800 font-semibold">PAN • LIB • MHL • BHS</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-slate-500">CREW RECRUITMENT FEE</span>
                  <span className="text-emerald-700 font-bold">₹0 (MLC 2006 PLEDGE)</span>
                </div>
              </div>

              {/* Quick Action in Card */}
              <div className="pt-2">
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold border border-slate-200 transition-colors"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-amber-600" />
                  <span>Call Operations Duty Desk: {COMPANY.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Global Fleet Metrics Strip */}
        <div className="mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {COMPANY.stats.map((s, idx) => (
            <div key={idx} className="space-y-1">
              <div className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-amber-600">
                {s.value}
              </div>
              <div className="text-xs sm:text-sm font-bold text-slate-800">{s.label}</div>
              <div className="text-[11px] text-slate-500 hidden sm:block">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
