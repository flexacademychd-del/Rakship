import type { Metadata } from "next";
import Link from "next/link";
import {
  Container,
  Droplets,
  Layers,
  Flame,
  Wind,
  Anchor,
  Users,
  Radar,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { INDUSTRIES, type Industry } from "@/data/industries";

export const metadata: Metadata = {
  title: "Maritime Industries We Serve | RAK Ship Management",
  description:
    "RAK Ship Management provides certified crew and ship management services across all segments of the maritime industry — from container ships and tankers to offshore support vessels, LNG carriers, and cruise liners.",
};

// Map icon string names to lucide components
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Container,
  Droplets,
  Layers,
  Flame,
  Wind,
  Anchor,
  Users,
  Radar,
  Shield,
};

// Accent palette — Tailwind-safe class strings
const ACCENT_CLASSES: Record<string, { bg: string; text: string; border: string; iconBg: string }> = {
  sky:    { bg: "bg-sky-50",    text: "text-sky-700",    border: "border-sky-200",    iconBg: "bg-sky-100"    },
  amber:  { bg: "bg-amber-50",  text: "text-amber-700",  border: "border-amber-200",  iconBg: "bg-amber-100"  },
  orange: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200", iconBg: "bg-orange-100" },
  cyan:   { bg: "bg-cyan-50",   text: "text-cyan-700",   border: "border-cyan-200",   iconBg: "bg-cyan-100"   },
  violet: { bg: "bg-violet-50", text: "text-violet-700", border: "border-violet-200", iconBg: "bg-violet-100" },
  teal:   { bg: "bg-teal-50",   text: "text-teal-700",   border: "border-teal-200",   iconBg: "bg-teal-100"   },
  rose:   { bg: "bg-rose-50",   text: "text-rose-700",   border: "border-rose-200",   iconBg: "bg-rose-100"   },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-700", border: "border-indigo-200", iconBg: "bg-indigo-100" },
  slate:  { bg: "bg-slate-100", text: "text-slate-700",  border: "border-slate-300",  iconBg: "bg-slate-200"  },
};

function IndustryCard({ industry, wide = false }: { industry: Industry; wide?: boolean }) {
  const Icon = ICON_MAP[industry.icon] ?? Container;
  const accent = ACCENT_CLASSES[industry.accentColor] ?? ACCENT_CLASSES.sky;

  return (
    <article
      className={`group bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-amber-400 hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col ${
        wide ? "lg:flex-row" : ""
      }`}
    >
      {/* Top accent strip */}
      <div className={`h-1.5 w-full ${accent.bg.replace("bg-", "bg-gradient-to-r from-")} lg:h-auto lg:w-1.5 ${wide ? "lg:block hidden" : ""}`} />

      <div className={`p-7 flex flex-col gap-5 flex-1 ${wide ? "lg:p-10" : ""}`}>
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className={`shrink-0 flex items-center justify-center h-12 w-12 rounded-2xl ${accent.iconBg}`}>
            <Icon className={`h-6 w-6 ${accent.text}`} />
          </div>
          <div>
            <h2 className={`font-heading font-extrabold text-slate-900 ${wide ? "text-2xl" : "text-xl"} leading-tight`}>
              {industry.name}
            </h2>
            <p className="text-xs font-semibold text-amber-600 mt-0.5 uppercase tracking-wide">
              {industry.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="font-sans text-slate-600 leading-relaxed text-sm">
          {industry.description}
        </p>

        {/* Body grid — services + vessel types */}
        <div className={`grid gap-5 mt-auto ${wide ? "lg:grid-cols-2" : ""}`}>
          {/* Services */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Services Provided
            </h3>
            <ul className="space-y-1.5">
              {industry.services.map((svc) => (
                <li key={svc} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-amber-500 shrink-0" />
                  <span>{svc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vessel Types */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">
              Vessel Types
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {industry.vesselTypes.map((type) => (
                <span
                  key={type}
                  className={`inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full ${accent.bg} ${accent.text} ${accent.border} border`}
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function IndustriesPage() {
  // Split: first row full-width, then pairs, last odd one full-width
  const [first, ...rest] = INDUSTRIES;
  const pairs: Industry[][] = [];
  for (let i = 0; i < rest.length - 1; i += 2) {
    pairs.push([rest[i], rest[i + 1]]);
  }
  const lastOdd = rest.length % 2 !== 0 ? rest[rest.length - 1] : null;

  return (
    <main className="bg-slate-50 pt-28 pb-16 min-h-screen">
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden py-20 px-4"
        style={{ background: "linear-gradient(135deg, #063B75 0%, #1689D5 100%)" }}
      >
        {/* Decorative grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Glow blobs */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />

        <div className="relative max-w-4xl mx-auto text-center space-y-5">
          <span className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Industry Coverage
          </span>
          <h1 className="font-heading font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl leading-tight">
            Maritime Industries{" "}
            <span className="text-amber-300">We Serve</span>
          </h1>
          <p className="font-sans text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            From ultra-large container vessels to offshore platforms and government support fleets — RAK Ship
            Management delivers certified, experienced maritime personnel for every segment of the global shipping industry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 pt-2 text-sm text-white/70 font-medium">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 inline-block" />
              9 Industry Segments
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
              MLC 2006 Certified
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-sky-300 inline-block" />
              Global Deployment
            </span>
          </div>
        </div>
      </section>

      {/* ── Industry Cards Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
        <div className="text-center mb-10">
          <h2 className="font-heading font-extrabold text-slate-900 text-3xl sm:text-4xl">
            Sector-Specific Expertise
          </h2>
          <p className="font-sans text-slate-500 mt-3 max-w-2xl mx-auto">
            Each maritime segment carries its own technical demands, certification requirements, and operational
            rhythms. Our sector-specialist crew pools reflect that reality.
          </p>
        </div>

        {/* First card — full width, horizontal on large screens */}
        <IndustryCard industry={first} wide />

        {/* Pairs */}
        {pairs.map((pair, i) => (
          <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {pair.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </div>
        ))}

        {/* Last odd card — full width */}
        {lastOdd && <IndustryCard industry={lastOdd} wide />}
      </section>

      {/* ── Stats Banner ── */}
      <section className="bg-[#063B75] py-14 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "9", label: "Industry Segments" },
            { value: "500+", label: "Officers in Pool" },
            { value: "72h", label: "Crew Shortlist SLA" },
            { value: "₹0", label: "Seafarer Fee" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-heading font-extrabold text-amber-400 text-4xl sm:text-5xl">{stat.value}</div>
              <div className="font-sans text-white/70 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section
        className="py-20 px-4"
        style={{ backgroundColor: "#EAF5FC" }}
      >
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <span className="inline-block bg-amber-100 text-amber-700 border border-amber-200 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
            Get in Touch
          </span>
          <h2 className="font-heading font-extrabold text-[#063B75] text-3xl sm:text-4xl leading-tight">
            Partner with RAK Ship Management
          </h2>
          <p className="font-sans text-slate-600 text-base leading-relaxed max-w-xl mx-auto">
            Whether you need a full crew change, a single specialist officer, or a long-term crewing partnership,
            our team is ready to deliver — with no placement fee charged to seafarers, ever.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm bg-[#063B75] text-white shadow-lg hover:bg-[#075DA8] transition-colors"
            >
              Contact Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-sm border-2 border-[#063B75] text-[#063B75] hover:bg-[#063B75] hover:text-white transition-colors"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
