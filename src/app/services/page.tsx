import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Crewing, Manning & Ship Management Services",
  description:
    "Comprehensive crewing and technical management services from RAK Ship Management.",
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      {/* Video Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-28 pb-14 sm:pt-36 sm:pb-20 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-terminal-bremerhaven.jpg"
          className="hidden md:block absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        >
          <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video">
            <video autoPlay muted loop playsInline poster="/images/rak-terminal-bremerhaven.jpg" className="h-full w-full object-cover">
              <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
            </video>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">
            Fleet Solutions Catalog
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Everything a Vessel Needs, <span className="text-amber-400">Crew to Spares</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Eight specialized maritime service lines operating under MLC 2006, STCW 2010, and ISO 9001:2015.
          </p>
        </div>
      </section>

      {/* Visual Services Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((s, idx) => (
            <div
              key={s.slug}
              id={s.slug}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-400 transition-all shadow-sm hover:shadow-xl flex flex-col"
            >
              <div className="relative h-56 w-full bg-[#061325]">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/80 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#063B75]">
                  0{idx + 1} · {s.badge}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-slate-900">
                    {s.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {s.shortDesc}
                  </p>

                  <ul className="mt-4 space-y-2 text-xs text-slate-700">
                    {s.deliverables.slice(0, 3).map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#063B75] hover:text-amber-600 transition-colors"
                  >
                    <span>View details &amp; FAQs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <Link
                    href="/contact"
                    className="px-4 py-2 rounded-full text-xs font-bold bg-amber-500 text-[#061325] hover:bg-amber-400 transition-colors"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
