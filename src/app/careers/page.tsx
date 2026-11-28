"use client";

import React, { useState } from "react";
import { Anchor, ShieldCheck, CheckCircle2, Send, Award } from "lucide-react";
import { COMPANY } from "@/data/company";

const RANKS = [
  "Master",
  "Chief Officer",
  "Second Officer",
  "Third Officer",
  "Chief Engineer",
  "Second Engineer",
  "Third Engineer",
  "Fourth Engineer",
  "Electrical Officer (ETO)",
  "Bosun",
  "Able Seaman (AB)",
  "Ordinary Seaman (OS)",
  "Oiler / Motorman",
  "Fitter",
  "Chief Cook",
  "Deck & Engine Cadets",
];

const VESSEL_TYPES = [
  "Oil & Product Tankers",
  "Chemical Tankers",
  "Bulk Carriers",
  "Container Ships",
  "LNG & LPG Carriers",
  "Offshore Support Vessels (DP / OSV)",
  "Cruise & Passenger Vessels",
];

export default function CareersPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    rank: "",
    vesselType: "",
    experienceYears: "",
    cdcNumber: "",
    availability: "Immediate",
    message: "",
    company_website: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.company_website) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 900);
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Video Hero Header */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-28 pb-14 sm:pt-36 sm:pb-20 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-bridge-radar.jpg"
          className="hidden md:block absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        >
          <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video">
            <video autoPlay muted loop playsInline poster="/images/rak-bridge-radar.jpg" className="h-full w-full object-cover">
              <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="h-4 w-4" />
            <span>MLC 2006 · ₹0 Placement Fee</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Careers at Sea — <span className="text-amber-400">Zero Fee Placement</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Join global shipowners with guaranteed-date allotments and honest relief schedules.
          </p>
        </div>
      </section>

      {/* Main Form & Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-9 border border-slate-200 shadow-md">
            <div className="mb-6 pb-4 border-b border-slate-100">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                Seafarer Registration
              </span>
              <h2 className="font-heading text-2xl font-bold text-slate-900 mt-1">
                Submit Your Maritime Profile
              </h2>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="inline-flex p-4 rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900">
                  Profile Registered
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Our crewing desk will contact you on{" "}
                  <strong>{formData.email}</strong> for matching vacancies.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold uppercase bg-slate-100 text-slate-800 hover:bg-slate-200"
                >
                  Register Another Profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="hidden">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.company_website}
                    onChange={(e) =>
                      setFormData({ ...formData, company_website: e.target.value })
                    }
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Full Name (As in Passport) *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="tel"
                    placeholder="WhatsApp / Phone Number *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                  <select
                    required
                    value={formData.rank}
                    onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="">Select Rank *</option>
                    {RANKS.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    required
                    value={formData.vesselType}
                    onChange={(e) => setFormData({ ...formData, vesselType: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  >
                    <option value="">Primary Vessel Experience *</option>
                    {VESSEL_TYPES.map((v) => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                  <input
                    required
                    type="text"
                    placeholder="CDC / Seaman's Book No. *"
                    value={formData.cdcNumber}
                    onChange={(e) => setFormData({ ...formData, cdcNumber: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="number"
                    min="0"
                    max="50"
                    step="0.5"
                    placeholder="Sea Time in Rank (Years) *"
                    value={formData.experienceYears}
                    onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Availability (e.g. Immediate)"
                    value={formData.availability}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Last 2 vessels, DWT, engine model, and valid visas (US C1/D, Schengen)"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-4 rounded-xl bg-slate-50 border border-slate-300 text-sm focus:bg-white focus:border-amber-500 focus:outline-none resize-y"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold bg-amber-500 text-[#061325] hover:bg-amber-400 transition-colors disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{loading ? "Submitting..." : "Submit Seafarer Profile (₹0 Fee)"}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Photos + Ranks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#061325] shadow-sm">
                <img
                  src="/images/rak-bulker-bridge.jpg"
                  alt="Deck Officers Bridge Watch"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-[#061325] shadow-sm">
                <img
                  src="/images/rak-diesel-engine.jpg"
                  alt="Marine Engine Room"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2">
                <Anchor className="h-5 w-5 text-amber-600" />
                <span>Active Ranks Recruiting</span>
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {RANKS.map((r) => (
                  <div key={r} className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium truncate">
                    {r}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-200 space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2 font-bold text-emerald-800 text-sm">
                <Award className="h-4 w-4" />
                <span>100% Free Placement Guarantee</span>
              </div>
              <p>
                We never charge seafarers for registration or joining. Send your CDC &amp; CV directly to{" "}
                <a href={`mailto:${COMPANY.emails.careers}`} className="font-bold text-[#063B75] underline">
                  {COMPANY.emails.careers}
                </a>.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
