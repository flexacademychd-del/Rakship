import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  CheckCircle2,
  ArrowRight,
  Ship,
  ChevronRight,
  PhoneCall,
  Anchor,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { COMPANY } from "@/data/company";
import FAQAccordion from "@/components/services/FAQAccordion";

interface Props {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) return {};

  return {
    title: `${service.title} | ${COMPANY.name}`,
    description: service.shortDesc,
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero with Service Photo */}
      <section className="pt-32 pb-16 relative overflow-hidden bg-[#061325]">
        <img
          src={service.image}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(6,59,117,0.85) 0%, rgba(6,19,37,0.92) 100%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-white/70 font-medium mb-6">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3 w-3" />
            <Link href="/services" className="hover:text-white">Services</Link>
            <ChevronRight className="h-3 w-3" />
            <span className="text-amber-400 font-bold truncate">{service.title}</span>
          </nav>

          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <Anchor className="h-3 w-3" />
              <span>{service.badge}</span>
            </span>
            <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-white leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200">{service.shortDesc}</p>

            <div className="pt-3 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase bg-amber-500 text-[#061325] hover:bg-amber-400 transition-colors inline-flex items-center gap-2"
              >
                Request Quotation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`tel:${COMPANY.phone}`}
                className="px-6 py-3 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 inline-flex items-center gap-2"
              >
                <PhoneCall className="h-3.5 w-3.5 text-amber-400" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Photo + Deliverables */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="rounded-3xl overflow-hidden shadow-lg aspect-[16/10] bg-[#061325]">
            <img
              src={service.image}
              alt={service.title}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-sm space-y-5">
            <h2 className="font-heading text-2xl font-extrabold text-slate-900">
              Scope &amp; Deliverables
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{service.overview}</p>
            <ul className="space-y-2.5">
              {service.deliverables.slice(0, 4).map((d, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 pt-2">
              {service.vessels.slice(0, 4).map((v) => (
                <span
                  key={v}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-[#063B75] text-xs font-semibold"
                >
                  <Ship className="h-3 w-3" />
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Compact Process & FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-heading text-xl font-extrabold text-slate-900 mb-3">
            How It Works
          </h3>
          {service.process.slice(0, 4).map((p) => (
            <div key={p.step} className="bg-white rounded-2xl p-4 border border-slate-200 flex gap-3">
              <span className="font-mono text-base font-extrabold text-amber-600">{p.step}</span>
              <div>
                <h4 className="font-heading text-sm font-bold text-slate-900">{p.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7">
          <FAQAccordion faqs={service.faqs} />
        </div>
      </section>

      {/* Related Services with Photos */}
      <section className="bg-white py-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-6">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedServices.map((rs) => (
              <Link
                key={rs.slug}
                href={`/services/${rs.slug}`}
                className="group rounded-2xl overflow-hidden bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all"
              >
                <div className="h-40 w-full overflow-hidden bg-[#061325]">
                  <img
                    src={rs.image}
                    alt={rs.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <h4 className="font-heading text-sm font-bold text-slate-900 group-hover:text-[#063B75]">
                    {rs.title}
                  </h4>
                  <p className="text-xs text-slate-600 line-clamp-2 mt-1">{rs.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
