"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";

const HERO_SCENES = [
  {
    src: "/videos/hero-cargo-ship.mp4",
    poster: "/images/rak-hero-ship.jpg",
    label: "Container Fleet at Sea",
  },
  {
    src: "/videos/crew-engineers-work.mp4",
    poster: "/images/rak-diesel-engine.jpg",
    label: "Marine Crew & Engineers",
  },
  {
    src: "/videos/ship-dock-cranes.mp4",
    poster: "/images/rak-port-cranes.jpg",
    label: "Port & Cargo Operations",
  },
  {
    src: "/videos/crew-welding-shipyard.mp4",
    poster: "/images/rak-shipyard-drydock.jpg",
    label: "Shipyard & Deck Crew",
  },
  {
    src: "/videos/ship-terminal-arrival.mp4",
    poster: "/images/rak-container-tokyo.jpg",
    label: "Terminal Vessel Arrival",
  },
  {
    src: "/videos/ship-ocean-liner.mp4",
    poster: "/images/rak-cruise-harbour.jpg",
    label: "Global Ocean Vessels",
  },
];

export default function HeroSection() {
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % HERO_SCENES.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative isolate flex min-h-[90vh] items-center overflow-hidden bg-[#061325] pt-36 pb-16 sm:pt-44 sm:pb-24">
      {/* Multi-Scene Ship & Crew Background Video Reel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#061325]"
      >
        <img
          src={HERO_SCENES[activeScene].poster}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70 transition-opacity duration-700"
        />

        {HERO_SCENES.map((scene, idx) => (
          <video
            key={scene.src}
            autoPlay
            muted
            loop
            playsInline
            preload={idx <= 1 ? "auto" : "metadata"}
            poster={scene.poster}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              idx === activeScene ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={scene.src} type="video/mp4" />
          </video>
        ))}

        <div className="absolute inset-0 z-10 bg-[#061325]/25" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#061325]/85 via-[#061325]/45 to-transparent" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#061325]/35 via-transparent to-[#061325]/85" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-slate-100 backdrop-blur-md">
            <BadgeCheck className="h-4 w-4 text-amber-400" />
            <span>Certified Crewing &amp; Manning Agency</span>
          </span>

          <h1 className="mt-6 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
            Certified crew &amp; manning agency for{" "}
            <span className="relative whitespace-nowrap text-amber-400">
              global shipping
            </span>{" "}
            companies
          </h1>

          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
            We supply STCW-certified and verified seafarers to shipowners, ship
            managers and offshore operators worldwide — with every certificate
            checked before anyone reaches your shortlist.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <a
              href="#request-crew"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-8 py-4 text-sm sm:text-base font-bold text-[#061325] shadow-lg shadow-amber-500/25 hover:bg-amber-400 transition-all"
            >
              <span>Request Crew</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={`tel:${COMPANY.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-4 text-sm sm:text-base font-semibold text-white backdrop-blur-md hover:bg-white hover:text-[#061325] transition-all"
            >
              <Phone className="h-4 w-4 text-amber-400" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>

            <Link
              href="/careers"
              className="inline-flex items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-4 text-sm font-semibold text-emerald-200 backdrop-blur-md hover:bg-emerald-500/25 transition-all"
            >
              Seafarer Portal (₹0 Fee)
            </Link>
          </div>
        </div>

        {/* Bottom Stats + Live Video Scene Switcher */}
        <div className="mt-14 pt-8 border-t border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 flex-1">
            {COMPANY.stats.slice(0, 4).map((s, idx) => (
              <div key={idx}>
                <div className="font-heading text-2xl sm:text-3xl font-extrabold text-amber-400">
                  {s.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-slate-200 mt-0.5">
                  {s.label}
                </div>
              </div>
            ))}
          </div>

          {/* Scene Selector Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.src}
                type="button"
                onClick={() => setActiveScene(idx)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all backdrop-blur-md border ${
                  idx === activeScene
                    ? "bg-amber-500 text-[#061325] border-amber-400 font-bold"
                    : "bg-white/10 text-slate-200 border-white/20 hover:bg-white/20"
                }`}
              >
                0{idx + 1} · {scene.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
