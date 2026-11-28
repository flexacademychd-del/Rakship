import React from "react";

const STEPS = [
  {
    step: "01",
    timeframe: "Same day",
    title: "Receive requirement",
    desc: "You send ranks, vessel type and flag, joining port and target dates. We confirm machinery and charterer vetting criteria the same working day.",
  },
  {
    step: "02",
    timeframe: "24–48 hrs",
    title: "Crew screening",
    desc: "Rank-specific desks shortlist from our register based on time in rank, vessel type, tonnage and machinery familiarity.",
  },
  {
    step: "03",
    timeframe: "2–4 days",
    title: "Verification",
    desc: "Certificates of competency and STCW modules are verified against issuing authorities, sea time is reconciled against CDC entries, and references are checked.",
  },
  {
    step: "04",
    timeframe: "5–15 days",
    title: "Documentation",
    desc: "Flag endorsements, approved clinic medicals, visas, and an MLC-compliant employment agreement checked against the full contract length.",
  },
  {
    step: "05",
    timeframe: "On schedule",
    title: "Deployment",
    desc: "Flights, transit visas, port agent liaison and joining letters coordinated to put the seafarer at the right gangway on time.",
  },
];

export default function FiveStepProcess() {
  return (
    <section className="relative py-20 bg-[#061325] text-slate-200 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-400 mb-3">
            <span className="h-px w-7 bg-amber-400" />
            How we work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            From requirement to gangway in five controlled steps
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            No stage is skipped to hit a date. If a step takes longer, you hear it from us first.
          </p>
        </div>

        <div className="relative">
          <span
            aria-hidden="true"
            className="absolute left-6 top-2 hidden h-[calc(100%-3rem)] w-px bg-gradient-to-b from-amber-500 via-white/20 to-transparent sm:block"
          />
          <ol className="flex flex-col gap-6">
            {STEPS.map((s) => (
              <li key={s.step} className="relative sm:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 hidden h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#0a2342] text-sm font-bold text-amber-400 sm:grid"
                >
                  {s.step}
                </span>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 backdrop-blur-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs font-bold text-amber-400 sm:hidden">
                      Step {s.step}
                    </span>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                      {s.title}
                    </h3>
                    <span className="rounded-full border border-white/15 px-3 py-0.5 text-xs font-medium text-slate-300">
                      {s.timeframe}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
