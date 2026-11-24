"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { ServiceFAQ } from "@/data/services";

interface FAQAccordionProps {
  faqs: ServiceFAQ[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-md space-y-4">
      <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-4">
        <HelpCircle className="h-5 w-5 text-[#063B75]" />
        <span>Frequently Asked Questions</span>
      </h2>
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen
                  ? "border-[#075DA8] bg-[#EAF5FC]"
                  : "border-slate-200 bg-slate-50 hover:border-slate-300"
              }`}
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left gap-4"
                aria-expanded={isOpen}
              >
                <span className="text-sm font-bold text-slate-900 leading-snug">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#063B75] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`transition-all duration-200 ${
                  isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                } overflow-hidden`}
              >
                <p className="px-5 pb-5 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
