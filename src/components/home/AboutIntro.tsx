import Image from "next/image";
import Link from "next/link";

const values = [
  "Professional Expertise",
  "Operational Excellence",
  "Safety & Compliance",
  "Global Maritime Solutions",
];

export default function AboutIntro() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
            <Image
              src="https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=800&q=80"
              alt="RAK Ship Management — Maritime Operations"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Accent bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#E8A83E]" />
          </div>

          {/* Right: Content */}
          <div className="flex flex-col gap-6">
            {/* Eyebrow */}
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#E8A83E] font-sans">
              About RAK Ship
            </span>

            {/* Heading */}
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Your Trusted Partner in the{" "}
              <span className="text-[#063B75]">Global Maritime Industry</span>
            </h2>

            {/* Paragraphs */}
            <p className="font-sans text-slate-600 text-base leading-7">
              RAK Ship Management Pvt. Ltd. is a premier certified crewing and ship
              management agency supplying STCW-certified officers, engineers, and
              ratings to shipowners, ship managers, and offshore operators
              worldwide. With a disciplined verification-first approach, we deliver
              verified crew shortlists within 72 hours — without compromising on
              quality or compliance.
            </p>
            <p className="font-sans text-slate-600 text-base leading-7">
              Headquartered in Zirakpur, Punjab, our operations span all major
              vessel types and global flag registries. Governed by MLC 2006 and
              audited to ISO 9001:2015, RAK Ship Management holds a zero-seafarer-fee
              policy, ensuring every placement is built on transparency, merit, and
              long-term maritime partnership.
            </p>

            {/* Value checklist */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              {values.map((val) => (
                <li key={val} className="flex items-center gap-3 font-sans text-sm font-medium text-slate-700">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#EAF5FC] border border-[#075DA8] flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#075DA8]" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                    </svg>
                  </span>
                  {val}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-[#063B75] hover:bg-[#075DA8] text-white font-sans font-semibold text-sm px-7 py-3 rounded-lg transition-colors duration-200"
              >
                Discover Our Company
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
