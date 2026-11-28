import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const POINTS = [
  "Certificates verified at source, never taken on trust",
  "Owners pay our fees — seafarers never do",
  "Duty desk staffed 24×7 for vessels and families",
  "Manning checked against the Safe Manning Document",
];

export default function AboutIntro() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="flex flex-col gap-5">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600">
              <span className="h-px w-7 bg-amber-500" />
              Who we are
            </span>

            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              Your trusted partner in global{" "}
              <span className="text-[#063B75]">marine recruitment</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              RAK Ship Management Pvt. Ltd. exists to solve one problem properly:
              putting genuinely qualified, correctly documented seafarers on board
              on the date we promised.
            </p>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              We are not a CV forwarding service. Every candidate has their
              certificates checked against the issuing authority and sea time
              reconciled against CDC entries before reaching your shortlist.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {POINTS.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#063B75] hover:bg-[#075DA8] text-white font-semibold text-sm px-7 py-3.5 transition-colors"
              >
                <span>More about us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 hover:border-[#063B75] text-slate-800 font-semibold text-sm px-7 py-3.5 transition-colors"
              >
                <span>Our services</span>
              </Link>
            </div>
          </div>

          {/* Right: Ship Bridge Photo */}
          <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] bg-slate-900">
            <img
              src="/images/rak-bulker-bridge.jpg"
              alt="View from the navigation bridge of an ocean bulk carrier"
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-amber-500" />
          </div>
        </div>
      </div>
    </section>
  );
}
