"use client";

import React from "react";
import { 
  ShieldCheck, 
  FileCheck2, 
  Globe2, 
  Clock, 
  Compass, 
  PhoneCall, 
  HeartHandshake, 
  Repeat
} from "lucide-react";

const REASONS = [
  {
    icon: <ShieldCheck className="h-6 w-6 text-emerald-600" />,
    badge: "MLC 2006 Certified",
    title: "Audited Regulatory Discipline",
    desc: "Licensed and audited to MLC 2006 Title 1.4 and ISO 9001:2015 process standards rather than improvised operations.",
  },
  {
    icon: <FileCheck2 className="h-6 w-6 text-amber-600" />,
    badge: "100% Verified",
    title: "Genuinely Qualified Crew",
    desc: "Certificates verified directly against national issuing administrations and sea time reconciled against official CDC entries.",
  },
  {
    icon: <Globe2 className="h-6 w-6 text-sky-600" />,
    badge: "20+ Countries",
    title: "Worldwide Crew Mobilization",
    desc: "Crew changes seamlessly coordinated across Europe, the Arabian Gulf, Southeast Asia, Far East, and the Americas.",
  },
  {
    icon: <Clock className="h-6 w-6 text-amber-700" />,
    badge: "≤ 72 Hours",
    title: "Fast, Honest Shortlist Turnaround",
    desc: "Verified shortlists inside 72 hours for standard ranks—and realistic schedules rather than empty promises for niche berths.",
  },
  {
    icon: <Compass className="h-6 w-6 text-[#0a2342]" />,
    badge: "Ex-Seagoing",
    title: "Technical Marine Leadership",
    desc: "Recruitment desks operated by professionals who have sailed the ranks they recruit for, ensuring authentic technical evaluation.",
  },
  {
    icon: <PhoneCall className="h-6 w-6 text-emerald-600" />,
    badge: "Always On",
    title: "24×7 Operations & Duty Support",
    desc: "A staffed line for vessels, masters, port agents, and seafarer families. Ships do not keep office hours, so neither do we.",
  },
  {
    icon: <HeartHandshake className="h-6 w-6 text-rose-600" />,
    badge: "₹0 Seafarer Fee",
    title: "Strict Zero-Fee Policy",
    desc: "Seafarers never pay a single rupee. Purely merit-based recruitment guarantees highly motivated, capable onboard professionals.",
  },
  {
    icon: <Repeat className="h-6 w-6 text-teal-600" />,
    badge: "96% Recurrent",
    title: "High Crew Retention Rate",
    desc: "Guaranteed family allotments and respectful shore communication keep officers returning to your fleet contract after contract.",
  },
];

export default function EightReasons() {
  return (
    <section className="py-24 bg-white border-t border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-bold text-amber-800 uppercase tracking-wider mb-3">
            <span>The RAK Ship Standard</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Eight Reasons Shipowners <span className="gradient-text-gold">Keep Coming Back</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Manning is easy to do poorly. Doing it in a way that survives a surprise Port State Control audit, an oil-major vetting, and an emergency crew change in an overseas port is a different discipline.
          </p>
        </div>

        {/* 8 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((r, i) => (
            <div
              key={i}
              className="bg-slate-50 border border-slate-200 rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 hover:bg-white hover:border-amber-400 hover:shadow-lg hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white border border-slate-200 shadow-sm">
                    {r.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white text-slate-700 border border-slate-200 font-semibold">
                    {r.badge}
                  </span>
                </div>

                <h3 className="font-heading text-base font-bold text-slate-900 mb-2">
                  {r.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {r.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>PILLAR 0{i + 1}</span>
                <span className="text-emerald-700 font-bold">VERIFIED</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
