"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { COMPANY } from "@/data/company";

export default function WhatsAppButton() {
  return (
    <aside aria-label="24/7 Emergency Duty Desk Support" className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact 24/7 Emergency Duty Desk on WhatsApp"
        className="group relative flex items-center gap-3 rounded-full bg-emerald-600 px-5 py-3.5 text-white shadow-2xl transition-all duration-300 hover:bg-emerald-500 hover:shadow-emerald-500/30 hover:scale-105"
      >
        <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-500"></span>
        </span>
        <MessageSquare className="h-5 w-5 fill-white text-emerald-600" />
        <div className="hidden text-left sm:block">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-200">24/7 Duty Desk</p>
          <p className="text-xs font-bold leading-tight">Chat on WhatsApp</p>
        </div>
      </a>
    </aside>
  );
}
