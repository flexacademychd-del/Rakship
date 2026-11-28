"use client";

import React, { useState } from "react";
import { 
  Camera, 
  X, 
  Maximize2 
} from "lucide-react";
import { GALLERY_ITEMS, GALLERY_CATEGORIES, GalleryItem } from "@/data/gallery";
import OwnerInquiryForm from "@/components/home/OwnerInquiryForm";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-28 pb-16 bg-slate-50">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-mono font-bold uppercase tracking-wider mb-4">
          <Camera className="h-4 w-4" />
          <span>Operational Archive</span>
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
          Vessels, Crew &amp; the Work Behind the <span className="gradient-text-gold">Crew List</span>
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
          A visual record of our managed vessels at sea, bridge watchkeepers, engine overhauls, simulator training sessions, and offshore mobilizations.
        </p>

        {/* Category Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? "bg-amber-600 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Fleet Operations Video Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl overflow-hidden bg-[#061325] border border-slate-200 shadow-md">
            <div className="relative aspect-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                poster="/images/rak-hero-ship.jpg"
                className="h-full w-full object-cover"
              >
                <source src="/videos/hero-cargo-ship.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-heading text-sm font-bold text-slate-900">Ocean Passage &amp; Container Fleet Operations</h3>
              <p className="text-xs text-slate-500 mt-0.5">Live commercial vessel navigation across international shipping routes.</p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#061325] border border-slate-200 shadow-md">
            <div className="relative aspect-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                poster="/images/rak-uns-sea-3.jpg"
                className="h-full w-full object-cover"
              >
                <source src="/videos/fleet-port-ship.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-heading text-sm font-bold text-slate-900">Port Departure &amp; Crew Change Operations</h3>
              <p className="text-xs text-slate-500 mt-0.5">Aerial view of cargo vessel departing commercial harbour terminal.</p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#061325] border border-slate-200 shadow-md">
            <div className="relative aspect-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                poster="/images/rak-diesel-engine.jpg"
                className="h-full w-full object-cover"
              >
                <source src="/videos/crew-engineers-work.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-heading text-sm font-bold text-slate-900">Engineering &amp; Technical Crew Inspections</h3>
              <p className="text-xs text-slate-500 mt-0.5">Marine engineers and electrical officers executing safety and equipment checks.</p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden bg-[#061325] border border-slate-200 shadow-md">
            <div className="relative aspect-video">
              <video
                autoPlay
                muted
                loop
                playsInline
                controls
                poster="/images/rak-port-cranes.jpg"
                className="h-full w-full object-cover"
              >
                <source src="/videos/ship-dock-cranes.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="p-4 bg-white">
              <h3 className="font-heading text-sm font-bold text-slate-900">Terminal Crane &amp; Cargo Handling</h3>
              <p className="text-xs text-slate-500 mt-0.5">Port loading and vessel turnaround coordination across global terminals.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group cursor-pointer rounded-3xl overflow-hidden bg-white border border-slate-200 hover:border-amber-400 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl relative"
            >
              <div className="relative h-64 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                
                <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-white/90 backdrop-blur-md text-amber-800 font-bold border border-slate-200 shadow-sm">
                  {item.category}
                </span>

                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/90 backdrop-blur-md text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="h-4 w-4" />
                </div>
              </div>

              <div className="p-5 space-y-1.5">
                <h3 className="font-heading text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 font-normal">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Lightbox */}
      {selectedImage && (
        <div
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-2xl"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white text-slate-800 hover:bg-slate-100 transition-colors shadow-md border border-slate-200"
              aria-label="Close Preview"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-80 sm:h-[500px] w-full bg-slate-900">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-2 border-t border-slate-100 bg-white">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                {selectedImage.category}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
                {selectedImage.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Inquiry Form */}
      <OwnerInquiryForm />

    </div>
  );
}
