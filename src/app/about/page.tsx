import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { ShieldCheck, MapPin, ArrowRight } from "lucide-react";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us — Certified Crewing & Manning Agency",
  description:
    "Learn about RAK Ship Management Pvt. Ltd. — certified crewing and ship management operating to MLC 2006, STCW, and ISO 9001:2015.",
};

const CONVENTIONS = [
  { name: "MLC 2006", desc: "Audited Reg 1.4 compliance with ₹0 recruitment fee to seafarers." },
  { name: "STCW 2010", desc: "Manila Amendments competency, simulator, and ECDIS standards." },
  { name: "ISO 9001:2015", desc: "Traceable document verification and quality management." },
  { name: "SOLAS & MARPOL", desc: "Strict safety and environmental training for deck and engine crew." },
  { name: "ISM & ISPS", desc: "Full compliance with vessel safety and port security codes." },
  { name: "BIMCO CREWMAN", desc: "Transparent international crew management agreements." },
];

export default function AboutPage() {
  return (
    <div className="bg-slate-50">
      {/* Video Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-28 pb-14 sm:pt-36 sm:pb-20 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-hero-ship.jpg"
          className="hidden md:block absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        >
          <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video">
            <video autoPlay muted loop playsInline poster="/images/rak-hero-ship.jpg" className="h-full w-full object-cover">
              <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
            </video>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">
            About RAK Ship Management
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Excellence at Sea, <span className="text-amber-400">Trusted Worldwide</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Led by ex-seagoing Master Mariners and Chief Engineers placing verified crew on schedule.
          </p>
        </div>
      </section>

      {/* Story + Visual Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                Built by People Who Have Stood the Watch
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our crewing desks are managed by Master Mariners and Chief Engineers who screen every officer&apos;s CoC, sea time, and machinery experience directly against flag registries before shortlisting.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#061325]">
                <img
                  src="/images/rak-bulker-bridge.jpg"
                  alt="Navigation Bridge Watch"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-[#061325]">
                <img
                  src="/images/rak-diesel-engine.jpg"
                  alt="Marine Propulsion Engineering"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
              <div>
                <span className="text-2xl font-extrabold text-amber-600">100%</span>
                <p className="text-xs text-slate-600 font-medium">Direct CoC Check</p>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-[#063B75]">≤ 72h</span>
                <p className="text-xs text-slate-600 font-medium">Shortlist SLA</p>
              </div>
              <div>
                <span className="text-2xl font-extrabold text-emerald-600">₹0</span>
                <p className="text-xs text-slate-600 font-medium">Seafarer Fee</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-56 w-full bg-[#061325]">
              <img
                src="/images/rak-container-tokyo.jpg"
                alt="Container Vessel Entering Harbor"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase text-slate-500">Headquarters</span>
                    <h3 className="text-base font-bold text-slate-900">{COMPANY.name}</h3>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600">{COMPANY.address.display}</p>
              </div>

              <div className="space-y-2 pt-3 border-t border-slate-100 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Quality System</span>
                  <span className="font-bold text-slate-900">ISO 9001:2015</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Labour Compliance</span>
                  <span className="font-bold text-emerald-700">MLC 2006 Reg 1.4</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-full bg-amber-500 text-[#061325] font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition-colors"
              >
                <span>Connect With Headquarters</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Conventions Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
            International Standards We Operate To
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CONVENTIONS.map((c) => (
            <div key={c.name} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm font-bold text-[#063B75]">{c.name}</h3>
                <p className="text-xs text-slate-600 mt-1">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
