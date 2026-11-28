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
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/services";

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users className="h-5 w-5" />,
  Wrench: <Wrench className="h-5 w-5" />,
  Compass: <Compass className="h-5 w-5" />,
  Boxes: <Boxes className="h-5 w-5" />,
  FileCheck: <FileCheck className="h-5 w-5" />,
  ShieldAlert: <ShieldAlert className="h-5 w-5" />,
  Anchor: <Anchor className="h-5 w-5" />,
  ClipboardCheck: <ClipboardCheck className="h-5 w-5" />,
};

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-slate-100/80" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">
              <span className="h-px w-7 bg-amber-500" />
              What we do
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Crewing and management services, end to end
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Eight service lines that cover a vessel&apos;s entire people and compliance workload.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#063B75] hover:bg-[#063B75] hover:text-white transition-colors shrink-0"
          >
            <span>View all services</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 8 Services Grid with Photos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group bg-white rounded-2xl overflow-hidden flex flex-col border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-amber-400"
            >
              {/* Service Photo */}
              <div className="relative h-48 w-full overflow-hidden bg-[#061325]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-95 group-hover:brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/80 via-[#061325]/20 to-transparent" />
                <span className="absolute bottom-3 left-4 grid h-10 w-10 place-items-center rounded-xl bg-white text-[#063B75] shadow-md transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  {ICON_MAP[service.icon] || <Anchor className="h-5 w-5" />}
                </span>
              </div>

              {/* Concise Card Body */}
              <div className="p-5 flex flex-1 flex-col justify-between gap-4">
                <div>
                  <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-[#063B75] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {service.shortDesc}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 group-hover:text-[#063B75] transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
