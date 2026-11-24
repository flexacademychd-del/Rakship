"use client";

import React, { useState } from "react";
import { 
  Calculator, 
  Ship, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function CrewCalculator() {
  const [vesselType, setVesselType] = useState("Oil & Product Tankers");
  const [scope, setScope] = useState("Full Complement (18-24 Crew)");
  const [flag, setFlag] = useState("Liberia");
  const [port, setPort] = useState("Singapore Anchorage");

  const getEstimates = () => {
    let shortlistTime = "48 - 72 Hours";
    let gangwayDays = "5 - 7 Days";
    let complianceNote = "SIRE 2.0 / CDI Matrix Pre-Screened";

    if (scope.includes("Single Rank")) {
      shortlistTime = "24 - 48 Hours";
      gangwayDays = "3 - 5 Days";
    } else if (scope.includes("Senior Officers")) {
      shortlistTime = "48 - 72 Hours";
      gangwayDays = "5 - 7 Days";
    }

    if (vesselType.includes("LNG") || vesselType.includes("Chemical")) {
      complianceNote = "Advanced Cargo Endorsements (GASCO/CHEMCO) Authenticated";
    } else if (vesselType.includes("Offshore")) {
      complianceNote = "IMCA Matrix & BOSIET/HUET Vantage Verified";
    }

    return { shortlistTime, gangwayDays, complianceNote };
  };

  const { shortlistTime, gangwayDays, complianceNote } = getEstimates();

  const handleApplyToForm = () => {
    const el = document.getElementById("request-crew");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      const serviceSelect = document.getElementById("req-service") as HTMLSelectElement;
      if (serviceSelect) {
        serviceSelect.value = "Crew Management";
      }
      const descBox = document.getElementById("req-requirement") as HTMLTextAreaElement;
      if (descBox) {
        descBox.value = `[Auto-configured via Calculator]\nVessel Class: ${vesselType}\nManning Scope: ${scope}\nFlag State: ${flag}\nTarget Joining Hub: ${port}\nTarget Mobilization: ${gangwayDays}`;
      }
    }
  };

  return (
    <section className="py-20 bg-slate-100/70 border-y border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-3">
            <Calculator className="h-3.5 w-3.5" />
            <span>Interactive Fleet Estimator</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Calculate Crew Readiness &amp; Mobilization Speed
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600">
            Configure your vessel parameters below to preview estimated verification turnaround, flag CRA readiness, and gangway arrival schedules.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-md">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-3">
              <Ship className="h-4 w-4 text-amber-600" />
              <span>1. Vessel &amp; Voyage Parameters</span>
            </h3>

            {/* Vessel Type */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                Vessel Category
              </label>
              <select
                value={vesselType}
                onChange={(e) => setVesselType(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
              >
                <option value="Oil & Product Tankers">Oil &amp; Product Tankers (MR / LR1 / Aframax)</option>
                <option value="Chemical Tankers">Chemical Tankers (IMO II/III)</option>
                <option value="Bulk Carriers">Bulk Carriers (Handy / Supramax / Capesize)</option>
                <option value="Container Ships">Container Ships (Feeder to ULCV)</option>
                <option value="LNG & LPG Gas Carriers">LNG &amp; LPG Gas Carriers</option>
                <option value="Offshore Support Vessels">Offshore Support Vessels (AHTS / PSV / DP2)</option>
                <option value="Cruise & Passenger Liners">Cruise &amp; Passenger Liners</option>
              </select>
            </div>

            {/* Manning Scope */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                Manning Scope
              </label>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
              >
                <option value="Full Complement (18-24 Crew)">Full Complement (Master down to Messman)</option>
                <option value="Senior Officers Only (Master, C/O, C/E, 2/E)">Senior Officers Only (Command &amp; Technical Core)</option>
                <option value="Engine Department Team (C/E, 2/E, 3/E, ETO, Oiler)">Engine Department Team &amp; Automation</option>
                <option value="Deck Officers & Watchkeeping Ratings">Deck Officers &amp; Watchkeeping Ratings</option>
                <option value="Single Rank Replacement (Emergency Reliever)">Single Rank Replacement (Urgent Berth Fill)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Flag State */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                  Flag State Registry
                </label>
                <select
                  value={flag}
                  onChange={(e) => setFlag(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                >
                  <option value="Liberia">Liberia (LISCR)</option>
                  <option value="Panama">Panama (AMP)</option>
                  <option value="Marshall Islands">Marshall Islands (IRI)</option>
                  <option value="Bahamas">Bahamas</option>
                  <option value="Cyprus / Malta">Cyprus / Malta (EU Flag)</option>
                  <option value="Other Open Registry">Other Open Registry</option>
                </select>
              </div>

              {/* Joining Port */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-700 font-semibold mb-2">
                  Anticipated Crew Change Hub
                </label>
                <select
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-sm focus:bg-white focus:border-amber-600 focus:outline-none"
                >
                  <option value="Singapore Anchorage">Singapore (Anchorages &amp; Terminals)</option>
                  <option value="UAE / Fujairah Offshore">UAE (Fujairah / Dubai / Khor Fakkan)</option>
                  <option value="Rotterdam / Antwerp">Rotterdam / Antwerp (ARA Hub)</option>
                  <option value="Houston / US Gulf">Houston / US Gulf Coast</option>
                  <option value="Colombo / Indian Ports">Colombo / Mumbai / Vizag</option>
                  <option value="Global Transit Port">Other Global Transit Port</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 rounded-3xl bg-white border-2 border-amber-500/40 shadow-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  Feasibility Summary
                </span>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                  GUARANTEED CAPACITY
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {/* Shortlist Turnaround */}
                <div>
                  <p className="text-xs font-mono text-slate-500 uppercase font-semibold">Verified Shortlist Delivery</p>
                  <p className="text-2xl sm:text-3xl font-extrabold text-amber-700">
                    {shortlistTime}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    CoCs, sea-time, and references cross-checked prior to submission.
                  </p>
                </div>

                {/* Estimated Gangway Arrival */}
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-xs font-mono text-slate-500 uppercase font-semibold">Estimated Gangway Embarkation</p>
                  <p className="text-xl sm:text-2xl font-bold text-[#0a2342]">
                    {gangwayDays}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Subject to flag CRA issuance ({flag}) and transit visas.
                  </p>
                </div>

                {/* Compliance & Vetting Matrix */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Compliance Verification</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    {complianceNote}. Zero seafarer placement fee guaranteed under MLC 2006.
                  </p>
                </div>
              </div>
            </div>

            {/* Transfer to Form CTA */}
            <button
              onClick={handleApplyToForm}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-amber-600 text-white hover:bg-amber-700 shadow-md transition-all"
            >
              <span>Apply Parameters &amp; Request Shortlist</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
