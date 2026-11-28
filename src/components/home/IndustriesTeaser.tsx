import Link from "next/link";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    name: "Container Ships",
    desc: "Feeder to ULCV complements with schedule-critical crew changes.",
    image: "/images/rak-uns-cargo-1.jpg",
  },
  {
    name: "Oil & Product Tankers",
    desc: "Officers with tanker endorsements and clean vetting history.",
    image: "/images/rak-uns-cargo-2.jpg",
  },
  {
    name: "Bulk Carriers",
    desc: "Handysize to Capesize crews experienced in cargo care.",
    image: "/images/rak-bulker-ganga.jpg",
  },
  {
    name: "Offshore & OSV",
    desc: "DP operators, anchor handling and platform supply crews.",
    image: "/images/rak-osv-saltfjord.jpg",
  },
  {
    name: "LNG & Gas Carriers",
    desc: "Gas-experienced officers with advanced cargo training.",
    image: "/images/rak-lng-shahamah.jpg",
  },
  {
    name: "Cruise & Passenger",
    desc: "Marine, hotel, galley and guest-service crew.",
    image: "/images/rak-cruise-harbour.jpg",
  },
];

export default function IndustriesTeaser() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">
            <span className="h-px w-7 bg-amber-500" />
            Industries we serve
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
            Crew matched to the vessel, not just the rank
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            We screen on vessel type, tonnage and machinery — every time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.name}
              href="/industries"
              className="group relative rounded-2xl overflow-hidden shadow-md aspect-[16/10] block bg-[#061325]"
            >
              <img
                src={industry.image}
                alt={industry.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061325]/90 via-[#061325]/35 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="font-heading font-bold text-lg text-white">
                  {industry.name}
                </h3>
                <p className="text-xs text-slate-200 mt-1">{industry.desc}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 rounded-full border border-[#063B75] text-[#063B75] hover:bg-[#063B75] hover:text-white font-semibold text-sm px-7 py-3 transition-colors"
          >
            <span>View all industries</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
