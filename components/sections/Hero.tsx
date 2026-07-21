"use client";

import Image from "next/image";
import Container from "@/components/ui/Container";

// ── Small floating metric pill ─────────────────────────────
function MetricBadge({
  value, label, icon, position, delay, accent
}: {
  value: string; label: string; icon: React.ReactNode;
  position: string; delay: string; accent: string;
}) {
  return (
    <div
      className={`absolute ${position} flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border border-white/70 animate-float ${delay} z-20`}
      style={{ background: "rgba(255,255,255,0.88)", backdropFilter: "blur(20px)" }}
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${accent}`}>
        {icon}
      </div>
      <div>
        <p className="text-base font-extrabold text-text-base leading-none">{value}</p>
        <p className="text-[11px] text-text-muted font-medium mt-0.5">{label}</p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero — SkillForge Enterprise"
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(150deg, #eef4ff 0%, #f8faff 50%, #e0f2fe 100%)",
        minHeight: "92vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* ── Background decoration ─────────────────────────── */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {/* Morphing blobs */}
        <div className="absolute -top-32 -left-20 w-[520px] h-[520px] rounded-full opacity-40 animate-blob"
          style={{ background: "radial-gradient(circle, #bbd4ff 0%, transparent 70%)" }} />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full opacity-30 animate-blob delay-500"
          style={{ background: "radial-gradient(circle, #a5f3fc 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-1/4 w-[360px] h-[360px] rounded-full opacity-25 animate-blob delay-300"
          style={{ background: "radial-gradient(circle, #c4b5fd 0%, transparent 70%)" }} />

        {/* Subtle dot grid */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #2060f0 1.5px, transparent 1.5px)",
            backgroundSize: "36px 36px",
          }} />
      </div>

      <Container>
        <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-10 xl:gap-16 items-center py-14 lg:py-20">

          {/* ── LEFT: Copy ─────────────────────────────────── */}
          <div className="text-center lg:text-left z-10">

            {/* Pill badge */}
            <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-2 rounded-full border animate-fade-up"
              style={{
                background: "rgba(255,255,255,0.75)",
                backdropFilter: "blur(16px)",
                borderColor: "rgba(32,96,240,0.2)",
                boxShadow: "0 2px 12px rgba(32,96,240,0.08)",
              }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-bold text-brand-700 tracking-widest uppercase">
                Enterprise Learning Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[2.75rem] sm:text-5xl xl:text-[3.75rem] font-extrabold leading-[1.05] tracking-tight text-text-base animate-fade-up delay-100">
              Upskill your{" "}
              <span className="relative inline-block">
                <span className="text-gradient-animated">entire workforce.</span>
                {/* Underline decoration */}
                <svg aria-hidden="true" className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" preserveAspectRatio="none">
                  <path d="M0 6 Q75 0 150 6 Q225 12 300 6" stroke="url(#ug)" strokeWidth="3" fill="none" strokeLinecap="round"/>
                  <defs>
                    <linearGradient id="ug" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2060f0"/>
                      <stop offset="100%" stopColor="#06b6d4"/>
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {" "}At scale.
            </h1>

            {/* Sub-copy */}
            <p className="mt-7 text-lg text-text-muted leading-relaxed max-w-xl mx-auto lg:mx-0 animate-fade-up delay-200">
              SkillForge gives L&amp;D teams the infrastructure to design, deploy, and
              measure learning programs for hundreds of employees — all from a single
              dashboard. No more spreadsheets, five tools, or guesswork.
            </p>

            {/* Feature checkmarks */}
            <ul className="mt-7 space-y-2.5 text-sm font-medium text-text-muted text-left inline-block animate-fade-up delay-300">
              {[
                "Curated curriculum built by industry experts",
                "Live mentorship & cohort-based learning",
                "Real-time analytics & ROI reporting",
              ].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-100 border border-brand-200 flex items-center justify-center">
                    <svg className="w-3 h-3 text-brand-600" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start animate-fade-up delay-400">
              <a
                href="#lead-form"
                id="hero-cta-primary"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/35"
                style={{ background: "linear-gradient(135deg, #2060f0 0%, #1a4ed8 100%)" }}
              >
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.2) 50%, transparent 65%)" }} />
                <span className="relative">Get a Free Demo</span>
                <svg className="relative w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>

              <a
                href="#how-it-works"
                id="hero-cta-secondary"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-text-base bg-white/80 border border-border hover:border-brand-300 hover:shadow-lg hover:bg-white transition-all duration-300 backdrop-blur-sm"
              >
                <svg className="w-4 h-4 text-brand-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                See How It Works
              </a>
            </div>

            {/* Social proof */}
            <div className="mt-10 pt-8 border-t border-border/50 flex items-center gap-4 justify-center lg:justify-start animate-fade-up delay-500">
              {/* Avatars */}
              <div className="flex -space-x-2.5">
                {["#2060f0","#06b6d4","#7c3aed","#f59e0b","#10b981"].map((c, i) => (
                  <div key={i}
                    className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold text-white shadow-sm"
                    style={{ backgroundColor: c }}>
                    {["PS","JR","AT","MK","SL"][i]}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-text-base">Trusted by 180+ enterprises</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                  <span className="text-xs text-text-muted ml-1">4.9/5 rating</span>
                </div>
              </div>
            </div>
          </div>

          {/* ── RIGHT: Image with floating metric badges ────── */}
          <div className="relative flex justify-center lg:justify-end z-10 animate-scale-in delay-200">

            {/* Image frame */}
            <div className="relative w-full max-w-[500px]">
              {/* Glow behind image */}
              <div className="absolute -inset-4 rounded-[2rem] opacity-30 blur-2xl pointer-events-none"
                style={{ background: "linear-gradient(135deg, #2060f0, #06b6d4, #7c3aed)" }} />

              {/* The image */}
              <div className="relative rounded-[1.75rem] overflow-hidden border border-white/60 shadow-2xl"
                style={{ background: "linear-gradient(145deg, #dbeafe 0%, #e0f2fe 100%)" }}>
                <Image
                  src="/hero-professionals.png"
                  alt="Enterprise learning professionals"
                  width={520}
                  height={500}
                  className="w-full object-cover object-top"
                  priority
                />
                {/* Subtle bottom vignette */}
                <div className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                  style={{ background: "linear-gradient(to top, rgba(220,235,255,0.5), transparent)" }} />
              </div>

              {/* Floating badge — TOP LEFT */}
              <MetricBadge
                position="top-5 -left-6 sm:-left-10"
                value="94% avg"
                label="Completion Rate"
                delay="delay-300"
                accent="bg-brand-50"
                icon={
                  <svg className="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                }
              />

              {/* Floating badge — BOTTOM RIGHT */}
              <MetricBadge
                position="bottom-12 -right-6 sm:-right-10"
                value="1,240"
                label="Active learners"
                delay="delay-500"
                accent="bg-cyan-50"
                icon={
                  <svg className="w-5 h-5 text-accent-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                }
              />

              {/* Floating badge — BOTTOM LEFT */}
              <MetricBadge
                position="-bottom-4 left-4"
                value="3 Live"
                label="Cohorts running now"
                delay="delay-700"
                accent="bg-green-50"
                icon={
                  <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.636 18.364a9 9 0 010-12.728m12.728 0a9 9 0 010 12.728M8.464 15.536a5 5 0 010-7.072m7.072 0a5 5 0 010 7.072M12 12h.01" />
                  </svg>
                }
              />
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom wave */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block" preserveAspectRatio="none">
          <path d="M0 56L1440 56L1440 24C1080 64 720 0 360 28C240 36 120 20 0 28Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
