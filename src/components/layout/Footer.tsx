import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  ExternalLink 
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";

export default function Footer() {
  return (
    <footer className="relative bg-[#061325] border-t border-slate-800 text-slate-300 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* MLC 2006 & Seafarer Protection Commitment Banner */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl border border-emerald-500/30 bg-[#0c2445] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 shrink-0">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-white font-bold text-base sm:text-lg">
                  MLC 2006 Strict Zero-Fee Seafarer Commitment
                </h4>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 uppercase tracking-wider border border-emerald-500/30">
                  Mandatory Notice
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl">
                Under the Maritime Labour Convention (MLC 2006 Regulation 1.4), RAK Ship Management Pvt. Ltd. never charges seafarers any registration, processing, joining, or medical fees. Recruitment is purely merit-based. Report any fee demands to our compliance desk.
              </p>
            </div>
          </div>
          <Link
            href="/careers"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-emerald-500 text-[#061325] hover:bg-emerald-400 transition-all shrink-0 shadow-lg shadow-emerald-500/20"
          >
            <span>Seafarer Portal</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 & 2: Brand & Profile */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative h-14 w-14 rounded-2xl overflow-hidden bg-white border border-slate-700 p-1 group-hover:border-amber-400 transition-colors shadow-md">
                <Image
                  src="/logo.jpg"
                  alt="RAK Ship Management Pvt. Ltd."
                  width={56}
                  height={56}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <span className="font-heading text-xl font-bold tracking-tight text-white group-hover:text-amber-400 transition-colors">
                  RAK SHIP MANAGEMENT
                </span>
                <p className="text-xs text-slate-400 font-mono tracking-wider uppercase">
                  Pvt. Ltd. • ISO 9001:2015 &amp; MLC 2006
                </p>
              </div>
            </Link>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Certified crewing, technical ship management, and maritime personnel solutions supplying STCW-certified officers, engineers, and ratings to commercial fleets worldwide.
            </p>

            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Verified candidate shortlists within 72 hours</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>Direct certificate verification with flag states</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>96% seafarer contract retention rate</span>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                Operational Accreditations
              </p>
              <div className="flex flex-wrap gap-2">
                {COMPANY.certifications.map((c) => (
                  <span
                    key={c.name}
                    className="px-2 py-1 rounded-md text-[10px] font-semibold bg-slate-800/80 border border-slate-700 text-slate-200"
                  >
                    {c.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Maritime Services */}
          <div className="space-y-3">
            <h5 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              Fleet Services
            </h5>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="hover:text-amber-400 transition-colors inline-block text-slate-300"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Quick Navigation */}
          <div className="space-y-3">
            <h5 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-amber-400 transition-colors">
                  All Services
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span>Careers at Sea</span>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                    Zero Fee
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-amber-400 transition-colors">
                  About the Company
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-amber-400 transition-colors">
                  FAQ Knowledgebase
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-amber-400 transition-colors">
                  Client &amp; Crew Reviews
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-amber-400 transition-colors">
                  Fleet &amp; Crew Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-amber-400 transition-colors">
                  Maritime Insights
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-400 transition-colors">
                  Contact &amp; Hotlines
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 5: Maritime Desks & Hotlines */}
          <div className="space-y-4">
            <h5 className="font-heading text-sm font-bold text-white uppercase tracking-wider">
              24/7 Operations Desk
            </h5>

            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">
                  {COMPANY.address.display}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                <a
                  href={`tel:${COMPANY.phone}`}
                  className="text-slate-200 hover:text-white font-mono transition-colors"
                >
                  {COMPANY.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sky-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY.emails.general}`}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {COMPANY.emails.general}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <a
                  href={`mailto:${COMPANY.emails.careers}`}
                  className="text-slate-200 hover:text-white transition-colors"
                >
                  {COMPANY.emails.careers}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-500 transition-all shadow-md"
              >
                <span>WhatsApp 24/7 Duty Desk</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Policies */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved. Registered under Indian Companies Act.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>•</span>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
            <span>•</span>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <span>•</span>
            <Link href="/disclaimer" className="hover:text-white transition-colors">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
