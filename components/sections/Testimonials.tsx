"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/constants";

// Star rating display
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-amber-400 fill-current"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// Individual testimonial card
function TestimonialCard({
  testimonial,
  isActive,
}: {
  testimonial: (typeof TESTIMONIALS)[0];
  isActive: boolean;
}) {
  return (
    <article
      aria-label={`Testimonial from ${testimonial.name}, ${testimonial.title}`}
      className={`relative group flex flex-col gap-5 p-7 rounded-2xl border bg-white transition-all duration-400 overflow-hidden ${
        isActive
          ? "border-brand-300 shadow-[0_12px_48px_0_rgba(32,96,240,0.18)] scale-[1.02]"
          : "border-border card-shadow"
      }`}
    >
      {/* Background gradient that reveals on hover/active */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br from-brand-50/80 to-accent-teal/5 transition-opacity duration-300 ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
      />

      {/* Top accent line */}
      <div
        aria-hidden="true"
        className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-brand-500 to-accent-teal transition-all duration-500 ${
          isActive ? "opacity-100" : "opacity-0 group-hover:opacity-80"
        }`}
      />

      {/* Quote mark */}
      <div
        aria-hidden="true"
        className="relative w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center text-brand-600 font-serif text-3xl leading-none pb-1 flex-shrink-0"
      >
        "
      </div>

      {/* Stars */}
      <div className="relative">
        <Stars />
      </div>

      {/* Quote text */}
      <blockquote className="relative text-sm text-text-muted leading-relaxed flex-1 italic">
        "{testimonial.quote}"
      </blockquote>

      {/* Attribution */}
      <footer className="relative flex items-center gap-3 pt-4 border-t border-border">
        {/* Gradient avatar */}
        <div
          aria-hidden="true"
          className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-500 to-accent-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-md shadow-brand-500/20"
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-bold text-text-base">
            {testimonial.name}
          </p>
          <p className="text-xs text-text-muted">
            {testimonial.title} ·{" "}
            <span className="text-brand-600 font-semibold">
              {testimonial.company}
            </span>
          </p>
        </div>
      </footer>
    </article>
  );
}

export default function Testimonials() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-20 lg:py-28 bg-bg relative overflow-hidden"
    >
      {/* Background decoration */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-0 w-96 h-96 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-teal/10 blur-3xl" />
      </div>

      <Container>
        <SectionHeading
          tag="Success Stories"
          title="Heard from the"
          highlight="people running L&D."
          subtitle="These are fictional quotes written for demonstration purposes — attributed to generic roles, never to real individuals or companies."
          center
        />

        {/* ── Desktop: 3-col grid ──────────────────────────────── */}
        <div
          role="list"
          aria-label="Testimonials"
          className="mt-14 hidden md:grid md:grid-cols-3 gap-6 relative z-10"
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              role="listitem"
              onMouseEnter={() => setActiveIdx(i)}
            >
              <TestimonialCard testimonial={t} isActive={i === activeIdx} />
            </div>
          ))}
        </div>

        {/* ── Mobile: single-card carousel ────────────────────── */}
        <div className="mt-14 md:hidden relative z-10">
          <div aria-live="polite" aria-atomic="true">
            <TestimonialCard
              testimonial={TESTIMONIALS[activeIdx]}
              isActive={true}
            />
          </div>

          {/* Carousel controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              onClick={() =>
                setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full border-2 border-border bg-white flex items-center justify-center text-text-muted hover:border-brand-400 hover:text-brand-600 hover:shadow-md transition-all text-lg"
            >
              ‹
            </button>

            {/* Dot indicators */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === activeIdx}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => setActiveIdx(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === activeIdx
                      ? "w-6 h-2.5 bg-brand-600"
                      : "w-2.5 h-2.5 bg-border hover:bg-brand-300"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() =>
                setActiveIdx((i) => (i + 1) % TESTIMONIALS.length)
              }
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full border-2 border-border bg-white flex items-center justify-center text-text-muted hover:border-brand-400 hover:text-brand-600 hover:shadow-md transition-all text-lg"
            >
              ›
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-10 text-center text-xs text-text-muted/50">
          ⚠ All testimonials above are fictional and written for this assignment.
          No real individuals or companies are referenced.
        </p>
      </Container>
    </section>
  );
}
