import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  CheckCircle2,
  ArrowRight,
  Ship,
  Clock,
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
    openGraph: {
      title: `${service.title} | ${COMPANY.name}`,
      description: service.shortDesc,
      type: "website",
    },
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const service = SERVICES.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* ── Hero Section ── navy gradient full-width */}
      <section
        className="pt-28 pb-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
      >
        {/* Decorative background elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-80 h-80 rounded-full border border-white/30" />
          <div className="absolute -bottom-20 -left-10 w-96 h-96 rounded-full border border-white/20" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-white/60 font-mono font-medium mb-8">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <ChevronRight className="h-3 w-3 text-white/40" />
            <span className="text-[#E8A83E] font-bold truncate max-w-xs">
              {service.title}
            </span>
          </nav>

          {/* Hero content */}
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8A83E]/20 border border-[#E8A83E]/40 text-[#E8A83E] text-xs font-mono font-bold uppercase tracking-wider">
              <Anchor className="h-3 w-3" />
              <span>{service.badge}</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              {service.title}
            </h1>

            <p className="text-base sm:text-lg text-white/80 font-medium">
              {service.tagline}
            </p>

            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-normal max-w-2xl">
              {service.overview}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-[#E8A83E] text-[#063B75] hover:bg-amber-400 transition-colors shadow-lg flex items-center gap-2"
              >
                Request Quotation
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={`tel:${COMPANY.phone}`}
                className="px-6 py-3 rounded-full text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 transition-colors flex items-center gap-2 backdrop-blur-sm"
              >
                <PhoneCall className="h-3.5 w-3.5 text-[#E8A83E]" />
                <span>Duty Desk: {COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Overview + Deliverables ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Overview text */}
          <div className="space-y-5">
            <div className="inline-block px-3 py-1 rounded-full bg-[#EAF5FC] border border-[#075DA8]/20 text-[#063B75] text-xs font-mono font-bold uppercase tracking-wider">
              Service Overview
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              What {service.title} Covers
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              {service.overview}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every engagement is bespoke — structured around your vessel flag, trading area, charterer
              vetting matrix, and operational timeline. Our team brings active maritime experience, not
              generic agency processes.
            </p>
          </div>

          {/* Right: Key Deliverables */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
            <h3 className="font-heading text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Key Deliverables
            </h3>
            <ul className="space-y-3">
              {service.deliverables.map((d, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                  </span>
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Operational Workflow Timeline ── */}
      <section className="bg-[#EAF5FC] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10 space-y-2">
            <div className="inline-block px-3 py-1 rounded-full bg-[#063B75]/10 border border-[#063B75]/20 text-[#063B75] text-xs font-mono font-bold uppercase tracking-wider">
              How It Works
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
              Operational Workflow
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto">
              A disciplined, step-by-step process ensures zero gaps between inquiry and delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {service.process.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-[#075DA8]/40 hover:shadow-md transition-all"
              >
                {/* Step number accent */}
                <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full bg-[#063B75]/5 group-hover:bg-[#063B75]/10 transition-colors" />
                <span className="inline-block text-2xl font-extrabold font-mono text-[#E8A83E] mb-3">
                  {p.step}
                </span>
                <h4 className="font-heading text-sm font-bold text-slate-900 mb-2">{p.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Vessel Types + FAQ side by side ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: FAQ Accordion (client component) */}
          <div className="lg:col-span-7">
            <FAQAccordion faqs={service.faqs} />
          </div>

          {/* Right: Vessel Types */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md">
              <h3 className="font-heading text-lg font-bold text-slate-900 mb-5 flex items-center gap-2">
                <Ship className="h-5 w-5 text-[#075DA8]" />
                Applicable Vessel Types
              </h3>
              <div className="flex flex-wrap gap-2">
                {service.vessels.map((v, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-full bg-[#EAF5FC] border border-[#075DA8]/20 text-[#063B75] text-xs font-semibold"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick facts card */}
            <div
              className="rounded-3xl p-8 text-white space-y-4"
              style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
            >
              <Clock className="h-7 w-7 text-[#E8A83E]" />
              <h4 className="font-heading text-lg font-bold">Need Rapid Response?</h4>
              <p className="text-sm text-white/80 leading-relaxed">
                Our 24/7 operations desk handles urgent requirements. For time-critical mobilizations,
                contact us directly — not through a web form.
              </p>
              <a
                href={`tel:${COMPANY.phone}`}
                className="inline-flex items-center gap-2 mt-2 text-sm font-bold text-[#E8A83E] hover:text-amber-300 transition-colors"
              >
                <PhoneCall className="h-4 w-4" />
                {COMPANY.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className="bg-white py-14 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-slate-900 mb-8">
            Explore Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedServices.map((rs) => (
              <Link
                key={rs.slug}
                href={`/services/${rs.slug}`}
                className="group block bg-slate-50 hover:bg-[#EAF5FC] rounded-2xl p-6 border border-slate-200 hover:border-[#075DA8]/30 shadow-sm hover:shadow-md transition-all space-y-3"
              >
                <span className="inline-block text-[10px] font-mono font-bold uppercase text-[#075DA8] bg-[#EAF5FC] border border-[#075DA8]/20 px-2.5 py-0.5 rounded-full">
                  {rs.badge}
                </span>
                <h4 className="font-heading text-sm font-bold text-slate-900 group-hover:text-[#063B75] transition-colors">
                  {rs.title}
                </h4>
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{rs.shortDesc}</p>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8A83E] group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-3 w-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA Section ── */}
      <section
        className="py-16 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #075DA8 100%)" }}
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-white/30" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8A83E]/20 border border-[#E8A83E]/40 text-[#E8A83E] text-xs font-mono font-bold uppercase tracking-wider mb-6">
            Get Started Today
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-4">
            Ready to Discuss {service.title}?
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Our maritime operations team is available 24/7. Contact us for a no-obligation consultation
            on how we can support your fleet requirements.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full text-sm font-bold bg-[#E8A83E] text-[#063B75] hover:bg-amber-400 transition-colors shadow-lg flex items-center gap-2"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 transition-colors backdrop-blur-sm"
            >
              All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
