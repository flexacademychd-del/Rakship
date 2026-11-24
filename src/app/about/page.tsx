import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { 
  ShieldCheck, 
  MapPin, 
  ArrowRight
} from "lucide-react";
import { COMPANY } from "@/data/company";
import EightReasons from "@/components/home/EightReasons";

export const metadata: Metadata = {
  title: "About Us — Certified Crewing & Manning Agency",
  description:
    "Learn about RAK Ship Management Pvt. Ltd. Founded and operated by ex-seagoing master mariners and marine engineers complying with MLC 2006, STCW, and ISO 9001:2015.",
};

const CONVENTIONS = [
  { name: "MLC 2006", full: "Maritime Labour Convention", desc: "Regulation 1.4 audited crewing discipline ensuring humane working conditions, prompt repatriation, and strict zero-fee recruitment for seafarers." },
  { name: "STCW 2010", full: "Standards of Training, Certification & Watchkeeping", desc: "Manila Amendments standards for maritime competency, simulator training, ECDIS certification, and watchkeeping compliance." },
  { name: "ISO 9001:2015", full: "Quality Management Systems", desc: "Independently audited operational and recruitment procedures with traceable document verification trails." },
  { name: "SOLAS & MARPOL", full: "Safety of Life at Sea & Marine Pollution", desc: "Continuous training of deck and engine personnel in environmental compliance (Annex I-VI) and emergency response." },
  { name: "ISM & ISPS Codes", full: "Safety Management & Port Facility Security", desc: "Strict adherence to vessel safety management systems (SMS) and ship security officer protocols." },
  { name: "BIMCO CREWMAN", full: "Standard Crew Management Agreement", desc: "Standardized international contracts ensuring transparent cost accounting and clear owner-manager responsibilities." },
];

export default function AboutPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <span>Enterprise Profile &amp; Maritime Standards</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Excellence at Sea, <span className="gradient-text-gold">Trusted Worldwide</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
          Founded and led by maritime professionals who have stood the watch on commercial vessels, bulk carriers, and tankers on international trade routes.
        </p>
      </section>

      {/* Story & Philosophy Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md space-y-5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Built by People Who Have Stood the Watch
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Manning a modern merchant vessel is not an administrative exercise in keyword matching; it is an unforgiving operational discipline. A missed certificate endorsement or an inadequately screened watchkeeper can result in off-hire penalties, charterer rejection, or catastrophic machinery breakdown.
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              At <strong>RAK Ship Management Pvt. Ltd.</strong>, our crewing desks are managed by seasoned Master Mariners and Chief Engineers. When you request a Second Engineer for a dual-fuel vessel or a Dynamic Positioning Operator for an offshore construction barge, our team understands the exact engine models, automation consoles, and vetting matrices required.
            </p>
            
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100">
              <div className="space-y-1">
                <span className="text-2xl font-extrabold text-amber-700 font-mono">100%</span>
                <p className="text-xs text-slate-600 font-medium">Direct Registry Verification</p>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-extrabold text-[#0a2342] font-mono">≤ 72h</span>
                <p className="text-xs text-slate-600 font-medium">Verified Shortlists Delivered</p>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-extrabold text-emerald-700 font-mono">₹0</span>
                <p className="text-xs text-slate-600 font-medium">Placement Fee to Seafarers</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 shadow-md p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
                <MapPin className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-slate-500 font-bold">Registered Office</span>
                <h3 className="text-lg font-bold text-slate-900">Headquarters</h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>RAK Ship Management Pvt. Ltd.</strong><br />
              {COMPANY.address.display}
            </p>

            <div className="pt-2 border-t border-slate-100 space-y-2 text-xs text-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Corporate Identity:</span>
                <span className="text-slate-900 font-mono font-bold">Registered Indian Enterprise</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Quality Framework:</span>
                <span className="text-slate-900 font-mono font-bold">ISO 9001:2015 Audited</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Labour Compliance:</span>
                <span className="text-emerald-700 font-mono font-bold">MLC 2006 Reg 1.4</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-amber-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-amber-700 transition-colors shadow-md"
              >
                <span>Connect With Headquarters</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Conventions We Operate To */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-wider text-[#0a2342] font-bold">
            Regulatory Framework
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            The International Conventions We Operate To
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Every seafarer deployed and every vessel managed adheres to the highest benchmarks established by the International Maritime Organization (IMO) and the International Labour Organization (ILO).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONVENTIONS.map((c, i) => (
            <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 hover:border-amber-400 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <span className="text-base font-extrabold font-mono text-amber-700">{c.name}</span>
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
              </div>
              <h4 className="text-sm font-bold text-slate-900">{c.full}</h4>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Eight Reasons Component */}
      <EightReasons />

    </div>
  );
}
