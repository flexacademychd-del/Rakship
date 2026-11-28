import React from "react";
import { Metadata } from "next";
import { COMPANY } from "@/data/company";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Crewing Desk & Global Fleet Support",
  description:
    "Reach RAK Ship Management Pvt. Ltd. crewing desks, 24/7 emergency operations line, and seafarer verification desk.",
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Video Hero Banner */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-28 pb-12 sm:pt-36 sm:pb-16 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-port-cranes.jpg"
          className="hidden md:block absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        >
          <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video">
            <video autoPlay muted loop playsInline poster="/images/rak-port-cranes.jpg" className="h-full w-full object-cover">
              <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
            </video>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">
            Global Operations Desk
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Talk to the <span className="text-amber-400">Crewing Desk</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Same-day response for fleet requirements — 24/7 duty phone active for urgent vessel relief.
          </p>
        </div>
      </section>

      {/* 3 Compact Desk Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
            <span className="text-[11px] font-bold uppercase text-amber-700">Shipowners &amp; Managers</span>
            <h3 className="text-lg font-bold text-slate-900">Commercial Crewing</h3>
            <a href={`mailto:${COMPANY.emails.operations}`} className="block text-sm font-mono font-bold text-[#063B75] hover:underline">
              {COMPANY.emails.operations}
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-2">
            <span className="text-[11px] font-bold uppercase text-emerald-700">Seafarers &amp; Cadets</span>
            <h3 className="text-lg font-bold text-slate-900">Verification Desk</h3>
            <a href={`mailto:${COMPANY.emails.careers}`} className="block text-sm font-mono font-bold text-[#063B75] hover:underline">
              {COMPANY.emails.careers}
            </a>
          </div>

          <div className="bg-white rounded-2xl p-6 border-2 border-amber-400 shadow-sm space-y-2">
            <span className="text-[11px] font-bold uppercase text-amber-700">24/7 Duty Line</span>
            <h3 className="text-lg font-bold text-slate-900">Urgent Mobilization</h3>
            <a href={`tel:${COMPANY.phone}`} className="block text-lg font-mono font-extrabold text-amber-600 hover:underline">
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Form & Map */}
      <OwnerInquiryForm />
    </div>
  );
}
