"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import Container from "@/components/ui/Container";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.replace("#", ""));

export default function Navbar() {
  const [isOpen, setIsOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const intersecting: Record<string, boolean> = {};
    const observers: IntersectionObserver[] = [];

    const pickActive = () => {
      for (const id of [...SECTION_IDS].reverse()) {
        if (intersecting[id]) { setActiveId(id); return; }
      }
      setActiveId("");
    };

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([e]) => { intersecting[id] = e.isIntersecting; pickActive(); },
        { rootMargin: "-15% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  const scroll = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    closeDrawer();
    const el = document.getElementById(href.slice(1));
    if (el) { el.scrollIntoView({ behavior: "smooth", block: "start" }); window.history.pushState(null, "", href); }
  }, [closeDrawer]);

  return (
    <>
      {/* ────────────────────────────────────────────────────────
          TOP ACCENT LINE — rainbow gradient, thin, classy
      ──────────────────────────────────────────────────────── */}
      <div aria-hidden className="fixed top-0 left-0 right-0 h-[3px] z-[60]"
        style={{ background: "linear-gradient(90deg, #2060f0 0%, #06b6d4 50%, #7c3aed 100%)" }} />

      {/* ────────────────────────────────────────────────────────
          MAIN NAV BAR
      ──────────────────────────────────────────────────────── */}
      <header
        role="banner"
        className={`fixed top-[3px] left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "shadow-[0_4px_24px_rgba(15,23,42,0.07)] border-b border-slate-100/80"
            : ""
        }`}
        style={{
          background: scrolled
            ? "rgba(255,255,255,0.82)"
            : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
        }}
      >
        <Container>
          <nav aria-label="Main navigation" className="flex items-center h-[64px] gap-8">

            {/* ── Logo ─────────────────────────────────────── */}
            <Link href="/" aria-label="SkillForge home" onClick={closeDrawer}
              className="group flex items-center gap-2.5 flex-shrink-0 mr-4">
              {/* Icon mark */}
              <div className="relative w-9 h-9 flex-shrink-0">
                <div className="w-full h-full rounded-[10px] flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #2060f0 0%, #06b6d4 100%)" }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                    <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round"/>
                    <path d="M9 7L11.5 8.5V11.5L9 13L6.5 11.5V8.5L9 7Z" fill="white"/>
                  </svg>
                </div>
                {/* Glow */}
                <div className="absolute inset-0 rounded-[10px] opacity-0 group-hover:opacity-50 blur-lg transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, #2060f0, #06b6d4)" }} />
              </div>
              {/* Word mark */}
              <div>
                <p className="font-extrabold text-[17px] tracking-tight leading-none text-slate-900">
                  Skill<span className="text-brand-600">Forge</span>
                </p>
                <p className="text-[9.5px] font-semibold tracking-[0.18em] text-slate-400 uppercase mt-[2px]">
                  Enterprise
                </p>
              </div>
            </Link>

            {/* ── Desktop links — center block ─────────────── */}
            <ul className="hidden md:flex items-center gap-0.5 flex-1" role="list">
              {NAV_LINKS.map((link) => {
                const id = link.href.replace("#", "");
                const active = activeId === id;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => scroll(e, link.href)}
                      aria-current={active ? "location" : undefined}
                      className={`relative group inline-flex items-center px-4 py-2 rounded-lg text-[13.5px] font-medium transition-all duration-200 ${
                        active
                          ? "text-brand-600 bg-brand-50/80"
                          : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                      }`}
                    >
                      {link.label}
                      {/* Underline */}
                      <span
                        aria-hidden
                        className={`absolute bottom-0 inset-x-3 h-[2px] rounded-full transition-all duration-300 origin-center ${
                          active
                            ? "scale-x-100 opacity-100"
                            : "scale-x-0 opacity-0 group-hover:scale-x-75 group-hover:opacity-60"
                        }`}
                        style={{ background: "linear-gradient(90deg, #2060f0, #06b6d4)" }}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* ── Desktop right-side actions ────────────────── */}
            <div className="hidden md:flex items-center gap-2 ml-auto flex-shrink-0">
              {/* Ghost sign-in */}
              <a
                href="#lead-form"
                onClick={(e) => scroll(e, "#lead-form")}
                className="px-4 py-2 text-[13.5px] font-medium text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-50 transition-all duration-200"
              >
                Sign In
              </a>

              {/* Divider */}
              <div className="w-px h-5 bg-slate-200 mx-1" aria-hidden />

              {/* Primary CTA */}
              <a
                href="#lead-form"
                id="navbar-cta"
                onClick={(e) => scroll(e, "#lead-form")}
                className="group relative inline-flex items-center gap-1.5 px-5 py-2.5 rounded-[10px] text-[13.5px] font-bold text-white overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/30 active:scale-95"
                style={{ background: "linear-gradient(135deg, #2060f0 0%, #1a4ed8 100%)" }}
              >
                {/* Hover shimmer */}
                <span aria-hidden className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "linear-gradient(100deg, transparent 30%, rgba(255,255,255,0.18) 50%, transparent 70%)" }} />
                <span className="relative">Request a Demo</span>
                <svg className="relative w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>

            {/* ── Mobile hamburger ─────────────────────────── */}
            <button
              id="mobile-menu-toggle"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-drawer"
              onClick={() => setIsOpen((o) => !o)}
              className="md:hidden ml-auto w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-100 transition-colors duration-200"
            >
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden>
                <rect className={`transition-all duration-300 origin-center ${isOpen ? "translate-y-[5px] rotate-45" : ""}`}
                  x="0" y="0" width="20" height="2" rx="1" fill="#334155"/>
                <rect className={`transition-all duration-200 ${isOpen ? "opacity-0" : ""}`}
                  x="4" y="6" width="16" height="2" rx="1" fill="#334155"/>
                <rect className={`transition-all duration-300 origin-center ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
                  x="0" y="12" width="20" height="2" rx="1" fill="#334155"/>
              </svg>
            </button>
          </nav>
        </Container>
      </header>

      {/* ── Overlay ──────────────────────────────────────────── */}
      <div onClick={closeDrawer} aria-hidden={!isOpen}
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        style={{ background: "rgba(15,23,42,0.35)", backdropFilter: "blur(8px)" }}
      />

      {/* ── Mobile Drawer ─────────────────────────────────────── */}
      <aside
        id="mobile-drawer"
        role="dialog"
        aria-modal
        aria-label="Mobile navigation"
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 md:hidden flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(32px)",
          boxShadow: "-24px 0 64px rgba(15,23,42,0.12)",
        }}
      >
        {/* Top accent */}
        <div aria-hidden className="h-[3px]"
          style={{ background: "linear-gradient(90deg, #2060f0, #06b6d4, #7c3aed)" }} />

        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-[9px] flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #2060f0, #06b6d4)" }}>
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="1.6" strokeLinejoin="round"/>
                <path d="M9 7L11.5 8.5V11.5L9 13L6.5 11.5V8.5L9 7Z" fill="white"/>
              </svg>
            </div>
            <span className="font-extrabold text-[16px] text-slate-900">
              Skill<span className="text-brand-600">Forge</span>
            </span>
          </div>
          <button onClick={closeDrawer} aria-label="Close menu"
            className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Drawer links */}
        <nav className="flex-1 overflow-y-auto p-4" aria-label="Mobile menu">
          <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-slate-400 px-2 mb-2">Menu</p>
          <ul className="space-y-0.5">
            {NAV_LINKS.map((link) => {
              const id = link.href.replace("#", "");
              const active = activeId === id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scroll(e, link.href)}
                    aria-current={active ? "location" : undefined}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                      active ? "bg-brand-50 text-brand-600 font-semibold" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${active ? "bg-brand-500" : "bg-slate-200"}`} />
                    {link.label}
                    {active && (
                      <svg className="ml-auto w-4 h-4 text-brand-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Drawer CTA */}
        <div className="px-5 pb-8 pt-3 border-t border-slate-100 space-y-2.5">
          <a
            href="#lead-form"
            onClick={(e) => scroll(e, "#lead-form")}
            id="mobile-cta"
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-200 active:scale-95"
            style={{ background: "linear-gradient(135deg, #2060f0, #1a4ed8)" }}
          >
            Request a Demo
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </a>
          <a
            href="#lead-form"
            onClick={(e) => scroll(e, "#lead-form")}
            className="flex items-center justify-center w-full py-3 rounded-xl text-sm font-medium text-slate-500 border border-slate-200 hover:border-brand-200 hover:text-brand-600 transition-all duration-200"
          >
            Sign In
          </a>
        </div>
      </aside>

      {/* Spacer: 3px accent + 64px navbar */}
      <div className="h-[67px]" aria-hidden />
    </>
  );
}
