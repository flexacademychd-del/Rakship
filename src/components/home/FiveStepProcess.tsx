"use client";

import React, { useState } from "react";
import { 
  FileText, 
  SearchCheck, 
  UserCheck, 
  PlaneTakeoff, 
  Ship, 
  CheckCircle2, 
  ArrowRight 
} from "lucide-react";

const STEPS = [
  {
    step: "01",
    timeframe: "Same Day",
    title: "Receive Requirement",
    desc: "You send ranks, vessel type, flag registry, joining port, and target dates. We review engine particulars, automation specs, and charterer vetting criteria (e.g. SIRE 2.0 / IMCA).",
    bullets: ["Vessel matrix intake", "Charterer vetting alignment", "Immediate feasibility confirmation"],
    icon: <FileText className="h-6 w-6 text-amber-600" />,
  },
  {
    step: "02",
    timeframe: "24 – 72 Hours",
    title: "Screen & Authenticate",
    desc: "Every candidate's CoC, GMDSS, and STCW courses are authenticated directly with the issuing maritime administrations. Sea-time is reconciled against official CDC entries.",
    bullets: ["Direct registry CoC verification", "CDC sea-time audit", "Technical superintendent interview"],
    icon: <SearchCheck className="h-6 w-6 text-sky-600" />,
  },
  {
    step: "03",
    timeframe: "48 – 72 Hours",
    title: "Owner Review & Selection",
    desc: "We present a clean, verified shortlist matrix. Your crewing superintendents interview the officers and give final sign-off.",
    bullets: ["Standardized officer matrices", "Direct video or phone interviews", "Zero obligation until accepted"],
    icon: <UserCheck className="h-6 w-6 text-emerald-600" />,
  },
  {
    step: "04",
    timeframe: "3 – 5 Days",
    title: "Flag CRA, Medicals & Visas",
    desc: "We process flag state applications (Panama, Liberia, Marshall Islands) to secure CRAs within 24–48 hours, conduct PEME medicals, and arrange flights and port agent handovers.",
    bullets: ["Expedited 24h CRA issuance", "PEME fit-for-sea examination", "C1/D & Schengen visa logistics"],
    icon: <PlaneTakeoff className="h-6 w-6 text-amber-600" />,
  },
  {
    step: "05",
    timeframe: "Active Voyage",
    title: "Gangway Sign-On & Support",
    desc: "The seafarer crosses the gangway. We manage monthly wage disbursements, guaranteed-date family allotments, and 24/7 shore-side assistance throughout the contract.",
    bullets: ["On-time monthly family allotments", "24/7 emergency response line", "Continuous appraisal & rotation planning"],
    icon: <Ship className="h-6 w-6 text-teal-600" />,
  },
];

export default function FiveStepProcess() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-800 uppercase tracking-wider mb-3">
            <span>Rigorous Deployment Control</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            From Requirement to Gangway in <span className="gradient-text-gold">Five Controlled Steps</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            No stage is skipped to hit an arbitrary deadline. If an exceptional step requires additional diligence, you hear it from our crewing desk before it ever becomes your operational problem.
          </p>
        </div>

        {/* Step Selector Pills for Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-10">
          {STEPS.map((s, idx) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(idx)}
              className={`p-4 rounded-2xl text-left border transition-all ${
                activeStep === idx
                  ? "bg-white border-amber-600 shadow-md ring-2 ring-amber-500/20"
                  : "bg-white/80 border-slate-200 hover:border-slate-300 text-slate-600"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-amber-700">STEP {s.step}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 font-semibold">
                  {s.timeframe}
                </span>
              </div>
              <h4 className={`text-xs font-bold ${activeStep === idx ? "text-slate-900" : "text-slate-700"}`}>
                {s.title}
              </h4>
            </button>
          ))}
        </div>

        {/* Active Step Detailed Showcase Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
                  {STEPS[activeStep].icon}
                </div>
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-amber-700 font-bold">
                    STAGE {STEPS[activeStep].step} • {STEPS[activeStep].timeframe}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
                    {STEPS[activeStep].title}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {STEPS[activeStep].desc}
              </p>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {STEPS[activeStep].bullets.map((b, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
                  Process Guarantee
                </span>
                <p className="text-sm font-bold text-slate-900">
                  Zero Detentions • Full Audit Trail
                </p>
                <p className="text-xs text-slate-600">
                  Every document verified with issuing authority before the joiner boards the flight.
                </p>
              </div>

              <a
                href="#request-crew"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-amber-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-700 shadow-md transition-all"
              >
                <span>Initiate Stage 01</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
