import Image from "next/image";
import Link from "next/link";

const industries = [
  {
    name: "Container Ships",
    desc: "ULCV & feeder vessel crewing specialists",
    image: "https://images.unsplash.com/photo-1593687858861-28cb9f958bb1?auto=format&fit=crop&w=600&q=80",
    slug: "container-ships",
  },
  {
    name: "Tankers",
    desc: "Crude, product & chemical tanker expertise",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80",
    slug: "tankers",
  },
  {
    name: "Bulk Carriers",
    desc: "Capesize to handysize — full crew solutions",
    image: "https://images.unsplash.com/photo-1504197885421-b6e31e7a2a0e?auto=format&fit=crop&w=600&q=80",
    slug: "bulk-carriers",
  },
  {
    name: "Offshore Support",
    desc: "PSV, AHTS & DP-rated offshore specialists",
    image: "https://images.unsplash.com/photo-1515162305285-0293e4767cc2?auto=format&fit=crop&w=600&q=80",
    slug: "offshore-support",
  },
  {
    name: "LNG Carriers",
    desc: "SIGTTO-standard gas carrier officers",
    image: "https://images.unsplash.com/photo-1500622944204-b135684e99fd?auto=format&fit=crop&w=600&q=80",
    slug: "lng-carriers",
  },
  {
    name: "Cruise Vessels",
    desc: "Hotel & marine crew for passenger ships",
    image: "https://images.unsplash.com/photo-1548450909-c5e0d84e9edb?auto=format&fit=crop&w=600&q=80",
    slug: "cruise-vessels",
  },
];

export default function IndustriesTeaser() {
  return (
    <section className="py-20 bg-[#F7FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#E8A83E] font-sans mb-3">
            Industries We Serve
          </span>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900">
            Crewing Solutions Across Every Vessel Type
          </h2>
          <p className="mt-4 font-sans text-slate-500 text-base max-w-2xl mx-auto">
            From ultra-large container vessels to specialized offshore support ships, RAK Ship Management delivers certified crew for every maritime segment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.slug}
              href="/industries"
              className="group relative rounded-xl overflow-hidden shadow-md aspect-[4/3] block"
            >
              <Image
                src={industry.image}
                alt={industry.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Dark gradient base */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#063B75]/80 via-[#063B75]/30 to-transparent" />
              {/* Default label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 transition-all duration-300 group-hover:translate-y-2 group-hover:opacity-0">
                <h3 className="font-heading font-bold text-lg text-white">{industry.name}</h3>
                <p className="font-sans text-xs text-blue-100 mt-0.5">{industry.desc}</p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#063B75]/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h3 className="font-heading font-bold text-xl text-white mb-2">{industry.name}</h3>
                <span className="inline-flex items-center gap-1.5 bg-[#E8A83E] text-[#063B75] font-sans font-semibold text-sm px-5 py-2 rounded-full">
                  Explore
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 14 14" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 7h10M8 3l4 4-4 4" />
                  </svg>
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/industries"
            className="inline-flex items-center gap-2 border-2 border-[#063B75] text-[#063B75] hover:bg-[#063B75] hover:text-white font-sans font-semibold text-sm px-8 py-3 rounded-lg transition-colors duration-200"
          >
            View All Industries
            <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
