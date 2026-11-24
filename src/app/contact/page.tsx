import React from "react";
import { Metadata } from "next";
import { 
  MapPin, 
  Clock, 
  ShieldCheck, 
  MessageSquare
} from "lucide-react";
import { COMPANY } from "@/data/company";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export const metadata: Metadata = {
  title: "Contact Us — Crewing Desk & Global Fleet Support",
  description:
    "Get in touch with RAK Ship Management Pvt. Ltd. Reach our crewing desks in Zirakpur/Mohali, 24/7 emergency operations line, and seafarer verification desk.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <span>Global Operations Contact</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Talk to the <span className="gradient-text-gold">Crewing Desk</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          We reply the same working day. Urgent vessel requirement or emergency joiner? Call or WhatsApp our 24/7 duty desk directly—it is staffed around the clock.
        </p>
      </section>

      {/* 3 Specialized Desk Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Desk 1: Shipowners */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
              For Shipowners &amp; Managers
            </span>
            <h3 className="text-xl font-bold text-slate-900">Commercial Crewing Desk</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Submit rank requirements, full crew complement bids, technical superintendency inquiries, or class audit support.
            </p>
            <div className="pt-2 space-y-2 text-xs">
              <p className="text-slate-500 font-medium">Direct Operations Email:</p>
              <a href={`mailto:${COMPANY.emails.operations}`} className="block text-slate-900 font-mono font-bold hover:text-amber-600 transition-colors">
                {COMPANY.emails.operations}
              </a>
            </div>
          </div>

          {/* Desk 2: Seafarers */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold">
              For Seafarers &amp; Cadets
            </span>
            <h3 className="text-xl font-bold text-slate-900">Candidate Verification Desk</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Submit your resume, verify contract vacancies, follow up on application status, or report unauthorized recruitment fees.
            </p>
            <div className="pt-2 space-y-2 text-xs">
              <p className="text-slate-500 font-medium">Seafarer Careers Email:</p>
              <a href={`mailto:${COMPANY.emails.careers}`} className="block text-slate-900 font-mono font-bold hover:text-emerald-700 transition-colors">
                {COMPANY.emails.careers}
              </a>
            </div>
          </div>

          {/* Desk 3: 24/7 Operations */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-amber-500/50 shadow-lg space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300 font-bold">
              Emergency Mobilization
            </span>
            <h3 className="text-xl font-bold text-slate-900">24/7 Vessel Duty Line</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Always active for vessels in port, urgent crew relief in transit, port state control situations, and seafarer family emergencies.
            </p>
            <div className="pt-2 space-y-2 text-xs">
              <p className="text-slate-500 font-medium">Telephone / WhatsApp:</p>
              <a href={`tel:${COMPANY.phone}`} className="block text-lg font-bold text-amber-700 font-mono hover:underline">
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* Office Details & Google Map Embed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-mono uppercase tracking-wider text-amber-700 font-bold">
                Physical Headquarters
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                Visit Our Operations Office
              </h2>
              <div className="space-y-3 text-xs sm:text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-900">RAK Ship Management Pvt. Ltd.</strong>
                    <p className="mt-0.5 leading-relaxed">{COMPANY.address.display}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#0a2342] shrink-0" />
                  <span>Office Hours: Monday – Saturday, 09:30 AM – 06:30 PM IST</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                  <span>Duty Desk: 24 Hours / 7 Days a Week (Worldwide)</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors shadow-md"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Duty Desk</span>
                </a>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 h-72 sm:h-96 shadow-md">
              <iframe
                title="RAK Ship Management Headquarters"
                src="https://www.google.com/maps?q=City+Court,+Zirakpur,+Mohali,+Punjab+140603&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0 transition-all duration-500"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Embedded Lead Form */}
      <OwnerInquiryForm />

    </div>
  );
}
