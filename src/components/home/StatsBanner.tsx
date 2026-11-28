import { ShieldCheck } from "lucide-react";

const CONVENTIONS = [
  { code: "STCW", desc: "STCW 2010 Manila Amendments" },
  { code: "MLC", desc: "Maritime Labour Convention 2006" },
  { code: "IMO", desc: "IMO Conventions" },
  { code: "ISO", desc: "ISO 9001:2015 Quality Management" },
  { code: "DG Shipping", desc: "DG Shipping Recognised Practice" },
];

export default function StatsBanner() {
  const items = [...CONVENTIONS, ...CONVENTIONS];

  return (
    <section
      aria-labelledby="trust-heading"
      className="relative border-b border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
          <div className="lg:w-72 lg:shrink-0">
            <h2
              id="trust-heading"
              className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500"
            >
              Trusted by global shipping companies
            </h2>
            <p className="mt-1.5 text-sm leading-snug text-slate-600">
              Operating to the conventions your inspectors audit against.
            </p>
          </div>

          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <ul className="flex w-max animate-marquee items-center gap-4 hover:[animation-play-state:paused]">
              {items.map((item, idx) => (
                <li
                  key={`${item.code}-${idx}`}
                  className="flex w-64 shrink-0 items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 transition-colors hover:border-[#063B75]/30 hover:bg-white"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                  <div>
                    <p className="text-base font-bold leading-none text-[#063B75]">
                      {item.code}
                    </p>
                    <p className="mt-1.5 text-xs leading-snug text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
