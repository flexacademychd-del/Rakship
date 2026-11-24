"use client";

import React, { useState } from "react";
import { 
  Send, 
  ShieldCheck, 
  Clock, 
  PhoneCall, 
  Mail, 
  CheckCircle2
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function OwnerInquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    country: "",
    service: "Crew Management",
    requirement: "",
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
    <section className="py-24 bg-slate-50 relative overflow-hidden" id="request-crew">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contacts & Commitments */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-3">
                <Clock className="h-3.5 w-3.5" />
                <span>Response Guaranteed Same Working Day</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                Request Crew Shortlist or <span className="gradient-text-gold">Technical Proposal</span>
              </h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed font-normal">
                Submit your vessel complement, rank requirements, or emergency relief needs. Our marine superintendents will evaluate your inquiry and deliver a verified candidate matrix within 72 hours.
              </p>
            </div>

            {/* Direct Desks */}
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-4 flex items-start gap-3.5 border border-slate-200 shadow-sm">
                <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 shrink-0 border border-amber-200">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-500 font-bold">Emergency 24/7 Operations Desk</h4>
                  <a href={`tel:${COMPANY.phone}`} className="text-sm font-bold text-slate-900 hover:text-amber-600 font-mono transition-colors">
                    {COMPANY.phoneDisplay}
                  </a>
                  <p className="text-[11px] text-slate-500">Immediate telephone coordination for urgent joining dates</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 flex items-start gap-3.5 border border-slate-200 shadow-sm">
                <div className="p-2.5 rounded-xl bg-sky-50 text-sky-700 shrink-0 border border-sky-200">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-500 font-bold">Direct Fleet Operations Email</h4>
                  <a href={`mailto:${COMPANY.emails.operations}`} className="text-sm font-bold text-slate-900 hover:text-sky-600 transition-colors">
                    {COMPANY.emails.operations}
                  </a>
                  <p className="text-[11px] text-slate-500">Send vessel particulars, Q88, or crew matrices directly</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 flex items-start gap-3.5 border border-slate-200 shadow-sm">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-700 shrink-0 border border-emerald-200">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-slate-500 font-bold">No Obligation Guarantee</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Zero fees or commitments until you review our verified candidate shortlists and formally approve joining.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-10 shadow-xl relative">
              
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex p-4 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-300">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-slate-900">
                    Requirement Successfully Lodged
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our crewing superintendent will review your specifications and contact your operations team at <strong className="text-amber-700">{formData.email}</strong> today.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 hover:bg-slate-200 text-slate-800 transition-colors"
                  >
                    Submit Another Requirement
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
                        Your Name / Rank <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Capt. A. Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Company Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Company / Shipping Line <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Trans-Ocean Maritime Pte Ltd"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Work Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Work Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="operations@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Country of Operation */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Country / Headquarters
                      </label>
                      <input
                        type="text"
                        placeholder="Singapore / UAE / India / Greece"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      />
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                        Service Required <span className="text-rose-500">*</span>
                      </label>
                      <select
                        id="req-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                      >
                        <option value="Crew Management">Crew Management (Full / Partial)</option>
                        <option value="Technical Management">Technical Ship Management</option>
                        <option value="Cruise Vessel Placement">Cruise Vessel Placement</option>
                        <option value="Marine Spare Parts">Marine Spare Parts Supply</option>
                        <option value="Flag Documentation">Flag State Documentation</option>
                        <option value="Offshore Crew Supply">Offshore Crew Supply (DP / OSV)</option>
                        <option value="Merchant Navy Recruitment">Merchant Navy Recruitment</option>
                        <option value="Crew Documentation">Crew Documentation &amp; Visas</option>
                        <option value="Other">Other / Bespoke Fleet Requirement</option>
                      </select>
                    </div>
                  </div>

                  {/* Detailed Requirement Box */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-1.5">
                      Requirement Particulars <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      id="req-requirement"
                      required
                      rows={4}
                      placeholder="Specify ranks required (e.g. Master, Chief Engineer), vessel type, flag, deadweight, machinery model, joining port, and anticipated embarkation dates."
                      value={formData.requirement}
                      onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                      className="w-full p-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none resize-y"
                    />
                  </div>

                  {/* Consent */}
                  <div className="flex items-start gap-2.5 pt-1 text-xs text-slate-600">
                    <input
                      type="checkbox"
                      id="consent"
                      required
                      checked={formData.consent}
                      onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                      className="mt-1 size-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
                    />
                    <label htmlFor="consent" className="cursor-pointer leading-relaxed">
                      I consent to RAK Ship Management Pvt. Ltd. processing this operational vessel requirement in accordance with international maritime privacy standards.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-600 text-white shadow-md hover:bg-amber-700 transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Validating &amp; Dispatching...</span>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>Submit Vessel Requirement for Shortlist</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-slate-500 pt-1 font-mono">
                    Urgent request? Call 24/7 Operations Duty Line directly at {COMPANY.phoneDisplay}
                  </p>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
