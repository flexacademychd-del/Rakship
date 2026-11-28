"use client";

import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export default function TestimonialsSlider() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section className="py-20 bg-slate-100/80" id="testimonials">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-amber-600 mb-2">
            <span className="h-px w-7 bg-amber-500" />
            Testimonials
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-900">
            Rated 5 stars by owners, managers and seafarers
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600">
            The people who keep coming back are the only review that counts in this industry.
          </p>
        </div>

        {/* Single Featured Carousel Card */}
        <div
          aria-label="Client testimonials"
          aria-roledescription="carousel"
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
            <figure className="grid gap-8 p-8 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12">
              <div>
                <Quote className="h-8 w-8 text-amber-500/40" />
                <blockquote className="mt-4 text-base sm:text-lg leading-relaxed text-slate-700">
                  &ldquo;{current.content}&rdquo;
                </blockquote>

                <figcaption className="mt-7 flex flex-wrap items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-amber-500 shadow-sm shrink-0 bg-slate-200">
                    <img
                      src={current.avatar}
                      alt={current.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span className="text-base font-bold text-slate-900 block">
                      {current.name}
                    </span>
                    <span className="text-xs sm:text-sm text-slate-500">
                      {current.role}, {current.company}
                    </span>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {current.location}
                  </span>
                </figcaption>
              </div>

              <div className="flex flex-col items-start gap-3 border-t border-slate-200 pt-6 lg:w-48 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
                <p className="text-xs font-semibold text-[#063B75]">
                  {current.vesselContext}
                </p>
                <p className="text-xs text-slate-500 leading-snug">
                  Verified client and seafarer feedback after contract completion.
                </p>
              </div>
            </figure>
          </div>

          {/* Carousel Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`View testimonial ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-7 bg-amber-500" : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={prev}
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-300 bg-white text-[#063B75] hover:bg-[#063B75] hover:text-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="grid h-10 w-10 place-items-center rounded-xl border border-slate-300 bg-white text-[#063B75] hover:bg-[#063B75] hover:text-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
