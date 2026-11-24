import Link from "next/link";

export default function CareersTeaser() {
  return (
    <section className="bg-[#063B75] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-[#E8A83E] font-sans mb-4">
              Careers at Sea
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white leading-tight mb-5">
              Build Your Future in the{" "}
              <span className="text-[#E8A83E]">Maritime Industry</span>
            </h2>
            <p className="font-sans text-blue-100 text-base leading-7 max-w-xl">
              Whether you are an experienced Master, a certified engineer, or an aspiring cadet
              starting your seafaring journey, RAK Ship Management connects you with premium
              vessel operators across the globe. We handle zero placement fees — your career
              advancement should never come with a price tag.
            </p>
          </div>

          {/* Right: Stats + Buttons */}
          <div className="flex flex-col items-center lg:items-end gap-8">
            {/* Quick stats row */}
            <div className="flex gap-8">
              <div className="text-center">
                <span className="block font-heading font-extrabold text-3xl text-[#E8A83E]">₹0</span>
                <span className="block font-sans text-xs text-blue-200 mt-0.5 uppercase tracking-wide">Placement Fee</span>
              </div>
              <div className="w-px bg-blue-500/40" />
              <div className="text-center">
                <span className="block font-heading font-extrabold text-3xl text-[#E8A83E]">96%</span>
                <span className="block font-sans text-xs text-blue-200 mt-0.5 uppercase tracking-wide">Retention Rate</span>
              </div>
              <div className="w-px bg-blue-500/40" />
              <div className="text-center">
                <span className="block font-heading font-extrabold text-3xl text-[#E8A83E]">72h</span>
                <span className="block font-sans text-xs text-blue-200 mt-0.5 uppercase tracking-wide">Shortlist Time</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/careers"
                className="inline-flex items-center justify-center gap-2 bg-[#E8A83E] hover:bg-amber-400 text-[#063B75] font-sans font-semibold text-sm px-7 py-3 rounded-lg transition-colors duration-200"
              >
                Explore Careers
                <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white text-white font-sans font-semibold text-sm px-7 py-3 rounded-lg transition-colors duration-200"
              >
                Register Profile
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
