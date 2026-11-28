import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { INDUSTRIES } from "@/data/industries";

export const metadata: Metadata = {
  title: "Maritime Industries We Serve | RAK Ship Management",
  description:
    "Certified crew and ship management across container ships, tankers, bulkers, gas carriers, offshore OSVs, and cruise vessels.",
};

export default function IndustriesPage() {
  return (
    <main className="bg-slate-50 min-h-screen">
      {/* Video Hero */}
      <section className="relative isolate overflow-hidden bg-[#061325] pt-28 pb-14 sm:pt-36 sm:pb-20 text-white">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-uns-cargo-1.jpg"
          className="hidden md:block absolute inset-0 -z-10 h-full w-full object-cover opacity-35"
        >
          <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061325]/80 via-[#061325]/70 to-[#061325]/95" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video">
            <video autoPlay muted loop playsInline poster="/images/rak-uns-cargo-1.jpg" className="h-full w-full object-cover">
              <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
            </video>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 mb-4">
            Industry Coverage
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold tracking-tight">
            Maritime Industries <span className="text-amber-400">We Serve</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-2xl mx-auto">
            Crew matched to your vessel type, tonnage, and machinery across 9 global shipping sectors.
          </p>
        </div>
      </section>

      {/* Visual Industry Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#061325]">
                <img
                  src={industry.image}
                  alt={industry.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    {industry.tagline}
                  </p>
                  <h2 className="font-heading text-xl font-extrabold text-white">
                    {industry.name}
                  </h2>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {industry.description}
                </p>

                <div className="space-y-3">
                  <ul className="space-y-1.5">
                    {industry.services.map((svc) => (
                      <li key={svc} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
                    {industry.vesselTypes.slice(0, 4).map((type) => (
                      <span
                        key={type}
                        className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-[#063B75]"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Compact CTA */}
      <section className="bg-[#061325] py-14 px-4 text-center text-white">
        <div className="max-w-2xl mx-auto space-y-5">
          <h2 className="font-heading font-extrabold text-2xl sm:text-3xl">
            Need certified crew for your fleet?
          </h2>
          <p className="text-sm text-slate-300">
            Verified shortlists delivered within 72 hours — ₹0 fee charged to seafarers.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold text-sm bg-amber-500 text-[#061325] hover:bg-amber-400 transition-colors"
            >
              <span>Request Crew</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm border border-white/30 text-white hover:bg-white/10 transition-colors"
            >
              <span>Our Services</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
