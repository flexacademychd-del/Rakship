"use client";

import React, { useState } from "react";
import {
  Send,
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { COMPANY } from "@/data/company";

export default function OwnerInquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: "Crew Management",
    requirement: "",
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
    <section className="py-20 bg-white border-t border-slate-200" id="request-crew">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">
            <span className="h-px w-7 bg-amber-500" />
            Get in touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
            Tell us what you need on board
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            Ranks, vessel type and flag, joining port and target date. That&apos;s enough for us to start.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contacts & Map */}
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=City+Court,+Zirakpur,+Mohali,+Punjab+140603"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#063B75] group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Office
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-900">
                      {COMPANY.address.display}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a href={`tel:${COMPANY.phone}`} className="group flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#063B75] group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Phone (24/7 Duty Desk)
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-slate-900">
                      {COMPANY.phoneDisplay}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={`mailto:${COMPANY.emails.general}`}
                  className="group flex items-start gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#063B75] group-hover:bg-amber-500 group-hover:text-white transition-colors">
                    <Mail className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Email
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-900">
                      {COMPANY.emails.general}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#063B75] group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      WhatsApp
                    </span>
                    <span className="mt-0.5 block text-sm text-slate-900">
                      Message our crewing desk
                    </span>
                  </span>
                </a>
              </li>

              <li className="flex items-start gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-[#063B75]">
                  <Clock className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Office hours
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-900">
                    Monday to Saturday, 9:30 AM – 6:30 PM IST
                  </span>
                </span>
              </li>
            </ul>

            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm h-52 bg-slate-100">
              <iframe
                src="https://www.google.com/maps?q=City+Court,+Zirakpur,+Mohali,+Punjab+140603&output=embed"
                title="RAK Ship Management office location on Google Maps"
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column: Concise Form */}
          <div className="rounded-3xl bg-slate-50 border border-slate-200 p-6 sm:p-9 shadow-sm">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="inline-flex p-4 rounded-full bg-emerald-100 text-emerald-700">
                  <CheckCircle2 className="h-10 w-10" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-slate-900">
                  Requirement Received
                </h3>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Our crewing desk will reply to{" "}
                  <strong>{formData.email}</strong> today.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full text-xs font-bold uppercase bg-white border border-slate-300 text-slate-800 hover:bg-slate-100"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="mb-2">
                  <h3 className="font-heading text-xl font-bold text-slate-900">
                    Request crew or ask a question
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    We reply the same working day. Urgent? Call or WhatsApp the duty desk.
                  </p>
                </div>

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
                    placeholder="Your Name / Rank *"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    required
                    type="text"
                    placeholder="Company / Vessel Name *"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="email"
                    placeholder="Work Email *"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone / WhatsApp *"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-11 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full h-11 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none"
                >
                  <option value="Crew Management">Crew Management</option>
                  <option value="Technical Management">Technical Ship Management</option>
                  <option value="Cruise Vessel Placement">Cruise Vessel Placement</option>
                  <option value="Marine Spare Parts">Marine Spare Parts Supply</option>
                  <option value="Flag Documentation">Flag State Documentation</option>
                  <option value="Offshore Crew Supply">Offshore Crew Supply</option>
                  <option value="Merchant Navy Recruitment">Merchant Navy Recruitment</option>
                  <option value="Crew Documentation">Crew Documentation &amp; Visas</option>
                </select>

                <textarea
                  required
                  rows={4}
                  placeholder="Ranks needed, vessel type and flag, joining port and target date *"
                  value={formData.requirement}
                  onChange={(e) =>
                    setFormData({ ...formData, requirement: e.target.value })
                  }
                  className="w-full p-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-sm focus:border-amber-500 focus:outline-none resize-y"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-sm font-bold bg-amber-500 text-[#061325] shadow-md hover:bg-amber-400 transition-colors disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span>{loading ? "Sending..." : "Submit Requirement"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
