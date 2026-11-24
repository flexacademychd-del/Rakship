"use client";

import React from "react";
import Link from "next/link";
import { 
  Users, 
  Wrench, 
  Compass, 
  Boxes, 
  FileCheck, 
  ShieldAlert, 
  Anchor, 
  ClipboardCheck, 
  ArrowRight 
} from "lucide-react";
import { SERVICES } from "@/data/services";

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users className="h-6 w-6" />,
  Wrench: <Wrench className="h-6 w-6" />,
  Compass: <Compass className="h-6 w-6" />,
  Boxes: <Boxes className="h-6 w-6" />,
  FileCheck: <FileCheck className="h-6 w-6" />,
  ShieldAlert: <ShieldAlert className="h-6 w-6" />,
  Anchor: <Anchor className="h-6 w-6" />,
  ClipboardCheck: <ClipboardCheck className="h-6 w-6" />,
};

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-800 uppercase tracking-wider mb-3">
              <span>Full-Spectrum Maritime Solutions</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
              Crewing and Fleet Management Services, <span className="gradient-text-gold">End to End</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Everything an ocean-going commercial or offshore vessel requires—from the verified crew list to emergency dry-dock oversight and class documentation.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-700 transition-colors group shrink-0"
          >
            <span>Explore all services in detail</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.slug}
              className="group bg-white rounded-3xl p-6 flex flex-col justify-between border border-slate-200 shadow-sm transition-all duration-300 hover:border-amber-400 hover:-translate-y-1 hover:shadow-xl"
            >
              <div>
                {/* Header Icon & Badge */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-3 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                    {ICON_MAP[service.icon] || <Anchor className="h-6 w-6" />}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
                    {service.badge}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed line-clamp-3">
                  {service.shortDesc}
                </p>

                {/* Scope Preview Bullets */}
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-1.5 text-[11px] text-slate-500">
                  {service.deliverables.slice(0, 2).map((d, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-600 font-bold">✓</span>
                      <span className="line-clamp-1">{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Link CTA */}
              <div className="pt-6 mt-4 border-t border-slate-100">
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 group-hover:text-slate-900 transition-colors"
                >
                  <span>Learn more &amp; specs</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
