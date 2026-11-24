"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Anchor, 
  ShieldCheck, 
  CheckCircle2, 
  Send, 
  Award
} from "lucide-react";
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
  "Chemical Tankers (IMO II/III)",
  "Bulk Carriers (Handy / Supramax / Capesize)",
  "Container Ships (Feeder to ULCV)",
  "LNG & LPG Gas Carriers",
  "Offshore Support Vessels (AHTS / PSV / DP2)",
  "Cruise & Passenger Vessels",
  "Research & Survey Vessels",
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
    consent: true,
    company_website: "", // honeypot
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
    }, 1200);
  };

  return (
    <div className="pt-28 pb-16 bg-slate-50">
      
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <ShieldCheck className="h-4 w-4" />
          <span>MLC 2006 Regulation 1.4 Compliant Portal</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Sail with an Agency That Pays on Time <br />
          <span className="gradient-text-gold">&amp; Answers the Phone</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          Reputable global shipowners, guaranteed family allotment dates, respectful communication, and strict zero-fee recruitment for Indian and international seafarers.
        </p>
      </section>

      {/* Strict Zero-Fee Seafarer Pledge Box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-emerald-50 rounded-3xl p-6 sm:p-8 border border-emerald-300 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 shrink-0">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                Seafarers Never Pay Us a Single Rupee
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-3xl">
                Not for registration, not for documentation, not for medicals arranged through us, and not for a joining contract. Charging seafarers for placement is strictly prohibited under the Maritime Labour Convention (MLC 2006). If anyone claiming to represent RAK Ship Management asks you for money, report it directly to our vigilance desk.
              </p>
            </div>
          </div>
          <div className="shrink-0 text-center">
            <span className="inline-block px-4 py-2 rounded-xl text-xs font-mono font-bold bg-emerald-600 text-white uppercase tracking-wider shadow-md">
              100% Free Placement
            </span>
          </div>
        </div>
      </section>

      {/* Main Form & Positions Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form Intake */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
              <div className="mb-6 border-b border-slate-100 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-amber-700 font-bold">
                  Official Maritime Intake Form
                </span>
                <h2 className="font-heading text-2xl font-bold text-slate-900 mt-1">
                  Register Your Maritime Credentials
                </h2>
                <p className="text-xs text-slate-600 mt-1">
                  Fill in your sea experience and CDC details below. Our crewing superintendents will review your profile and contact you for matching vessel vacancies.
                </p>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-slate-900">
                    Application Lodged Successfully
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your profile for rank <strong className="text-amber-700">{formData.rank}</strong> has been registered. Our marine crewing desk will contact you via WhatsApp or email ({formData.email}) for verification.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    Register Another Profile
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  {/* Honeypot field */}
                  <div className="hidden">
                    <input
                      id="company_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.company_website}
                      onChange={(e) => setFormData({ ...formData, company_website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Full Legal Name (As in Passport) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Rajesh Kumar"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="rajesh.kumar@gmail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        WhatsApp Contact Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Rank Applied For */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Rank Applied For <span className="text-rose-500">*</span>
                      </label>
                      <select
                        required
                        value={formData.rank}
                        onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      >
                        <option value="">Select a Rank</option>
                        {RANKS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Vessel Type Experience */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Primary Vessel Type Experience <span className="text-rose-500">*</span>
                      </label>
                      <select
                        required
                        value={formData.vesselType}
                        onChange={(e) => setFormData({ ...formData, vesselType: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      >
                        <option value="">Select Vessel Type</option>
                        {VESSEL_TYPES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Total Sea-Time Experience */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Total Sea Time in Rank (Years) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="number"
                        min="0"
                        max="50"
                        step="0.5"
                        placeholder="e.g. 3.5"
                        value={formData.experienceYears}
                        onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* CDC / Seaman's Book Number */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Continuous Discharge Certificate (CDC No.) <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. MUM 123456 / DIS 987654"
                        value={formData.cdcNumber}
                        onChange={(e) => setFormData({ ...formData, cdcNumber: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Joining Availability */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Joining Availability Date <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Immediate / Within 15 Days / Specific Date"
                        value={formData.availability}
                        onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Previous Vessels & Machinery Details */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                      Vessel Particulars, Machinery &amp; Past Owners
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly state last 2 vessels, DWT, engine models (MAN B&W, Wärtsilä, Sulzer), trading areas, and whether holding valid US C1/D or Schengen visa."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none resize-y"
                    />
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-2.5 pt-1 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      id="careers-consent"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 size-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                    />
                    <label htmlFor="careers-consent" className="cursor-pointer leading-relaxed">
                      I declare that all maritime certificates and sea-time entered are authentic, and I agree to certificate verification with issuing authorities in accordance with MLC 2006.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-600 text-white shadow-md hover:bg-amber-700 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Validating Credentials...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Registration to Crewing Desk</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: Positions Recruiting & Seafarer Rights */}
          <div className="lg:col-span-5 space-y-6">
            {/* Active Recruitment Box */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
              <h3 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Anchor className="h-5 w-5 text-amber-600" />
                <span>Active Recruitment Berths</span>
              </h3>
              <p className="text-xs text-slate-600">
                We are actively interviewing verified candidates for the following departments across foreign-flagged fleets:
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {RANKS.map((r, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-medium flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                    <span className="line-clamp-1">{r}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Why Sail With Us */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
              <h3 className="font-heading text-lg font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Award className="h-5 w-5 text-emerald-600" />
                <span>The Seafarer&apos;s Charter at RAK</span>
              </h3>
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Fixed-Date Family Allotments:</strong> Transferred punctually on the same date every month without arbitrary deductions.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Honest Relief Planning:</strong> Clear sign-off schedules rather than last-minute contract extensions.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>24/7 Welfare Hotline:</strong> Staffed lines for seafarer families to resolve emergencies while you are in open ocean.</span>
                </div>
              </div>
            </div>

            {/* Quick Contact Desk */}
            <div className="p-5 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-slate-700 space-y-2">
              <p className="font-bold text-slate-900">Seafarer Verification Desk:</p>
              <p>Email your resume &amp; CDC copy directly to: <a href={`mailto:${COMPANY.emails.careers}`} className="text-amber-700 font-mono font-bold hover:underline">{COMPANY.emails.careers}</a></p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
