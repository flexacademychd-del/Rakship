import Link from "next/link";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";

export default function CareersTeaser() {
  return (
    <section className="relative isolate overflow-hidden bg-[#061325] py-20 sm:py-24">
      <div className="hidden md:block absolute inset-0 -z-10 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/rak-uns-sea-3.jpg"
          className="h-full w-full object-cover opacity-35 brightness-90"
        >
          <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#061325]/90 via-[#0a2342]/75 to-[#061325]/95" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="md:hidden mb-6 rounded-2xl overflow-hidden border border-white/15 aspect-video bg-[#061325]">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster="/images/rak-uns-sea-3.jpg"
            className="h-full w-full object-cover"
          >
            <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
          </video>
        </div>
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-400 mb-3">
          <span className="h-px w-7 bg-amber-400" />
          Ready to sail with excellence
        </span>

        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-tight">
          Need qualified crew?
          <span className="mt-1 block text-amber-400">
            Let&apos;s build your dream crew today.
          </span>
        </h2>

        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
          Send the rank, vessel type and joining port for a verified shortlist
          within 72 hours — or explore zero-fee seafarer careers across global fleets.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#request-crew"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 hover:bg-amber-400 text-[#061325] font-bold text-sm sm:text-base px-8 py-4 transition-colors shadow-lg"
          >
            <span>Request crew</span>
            <ArrowRight className="h-4 w-4" />
          </a>

          <Link
            href="/careers"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white hover:text-[#061325] text-white font-semibold text-sm sm:text-base px-7 py-4 transition-colors backdrop-blur-md"
          >
            <span>Explore Careers (₹0 Fee)</span>
          </Link>

          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500 hover:text-white text-emerald-200 font-semibold text-sm sm:text-base px-7 py-4 transition-colors backdrop-blur-md"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>

          <a
            href={`tel:${COMPANY.phone}`}
            className="hidden lg:inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-slate-200 hover:text-white transition-colors"
          >
            <Phone className="h-4 w-4 text-amber-400" />
            <span>Call now</span>
          </a>
        </div>
      </div>
    </section>
  );
}
