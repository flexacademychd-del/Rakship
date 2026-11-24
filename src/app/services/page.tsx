import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { 
  Users, 
  Wrench, 
  Compass, 
  Boxes, 
  FileCheck, 
  ShieldAlert, 
  Anchor, 
  ClipboardCheck, 
  ArrowRight,
  CheckCircle2,
  Ship
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/company";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export const metadata: Metadata = {
  title: "Crewing, Manning & Ship Management Services",
  description:
    "Comprehensive crewing and technical management services from RAK Ship Management. STCW certified officers, dry-docking, spares, flag documentation, and offshore manning.",
};

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users className="h-7 w-7" />,
  Wrench: <Wrench className="h-7 w-7" />,
  Compass: <Compass className="h-7 w-7" />,
  Boxes: <Boxes className="h-7 w-7" />,
  FileCheck: <FileCheck className="h-7 w-7" />,
  ShieldAlert: <ShieldAlert className="h-7 w-7" />,
  Anchor: <Anchor className="h-7 w-7" />,
  ClipboardCheck: <ClipboardCheck className="h-7 w-7" />,
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-16 bg-slate-50">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <span>Fleet Solutions Catalog</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Everything a Vessel Needs, From <br />
          <span className="gradient-text-gold">Crew List to Spares Order</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto font-normal leading-relaxed">
          Operating under MLC 2006, STCW 2010 Manila Amendments, and ISO 9001:2015 quality frameworks to protect your vessels from detentions, downtime, and regulatory non-compliance.
        </p>
      </section>

      {/* Services List Detailed Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {SERVICES.map((s, idx) => (
          <div
            key={s.slug}
            id={s.slug}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 hover:border-amber-400 transition-all shadow-md"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Title & Overview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
                    {ICON_MAP[s.icon] || <Anchor className="h-7 w-7" />}
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#0a2342] font-bold">
                      SERVICE 0{idx + 1} • {s.badge}
                    </span>
                    <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {s.title}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                  {s.overview}
                </p>

                {/* Vessels supported */}
                <div className="pt-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-2 flex items-center gap-1.5">
                    <Ship className="h-3.5 w-3.5 text-amber-600" />
                    <span>Applicable Vessel Categories</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {s.vessels.map((v, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg text-xs bg-slate-100 border border-slate-200 text-slate-700 font-medium"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Scope Deliverables */}
              <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-amber-700 font-bold border-b border-slate-200 pb-2">
                  Scope of Deliverables
                </h4>

                <ul className="space-y-2.5 text-xs text-slate-700">
                  {s.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-relaxed font-medium">{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <Link
                    href={`/services/${s.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 hover:text-slate-900 transition-colors"
                  >
                    <span>Read in-depth specifications &amp; FAQs</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <a
                    href="#request-crew"
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                  >
                    Request
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* Inquiry Form */}
      <OwnerInquiryForm />
    </div>
  );
}
