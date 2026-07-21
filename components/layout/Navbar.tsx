"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import Container from "@/components/ui/Container";

// Chevron down icon for dropdown menus
const ChevronDown = () => (
  <svg className="w-3.5 h-3.5 ml-1 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const closeDrawer = useCallback(() => setIsOpen(false), []);

  return (
    <>
      {/* ────────────────────────────────────────────────────────
          TOP BANNER — Very light blue bg, stats
      ──────────────────────────────────────────────────────── */}
      <div className="bg-[#f0f6ff] text-[#1e40af] py-2 text-xs sm:text-sm font-medium flex items-center justify-center gap-3 sm:gap-6 w-full z-[60] px-4">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="hidden sm:inline">Trusted by 500+ companies worldwide</span>
        </div>
        <span className="text-blue-300 hidden sm:inline">|</span>
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <span className="hidden sm:inline">50,000+ learners empowered</span>
        </div>
        <span className="text-blue-300 hidden sm:inline">|</span>
        <a href="#lead-form" className="flex items-center gap-1 hover:underline text-blue-700 font-semibold">
          <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Book a personalized demo today <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      {/* ────────────────────────────────────────────────────────
          MAIN NAV BAR — Floating rounded box
      ──────────────────────────────────────────────────────── */}
      <header className="absolute top-12 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto w-full">
        <nav
          aria-label="Main navigation"
          className="flex items-center justify-between h-[72px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] px-4 sm:px-6 border border-slate-100/50"
        >
          {/* ── Logo ─────────────────────────────────────── */}
          <Link href="/" aria-label="SkillForge home" onClick={closeDrawer} className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-[10px] flex items-center justify-center bg-blue-600 shadow-md shadow-blue-600/20">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path d="M9 2L15.5 5.5V12.5L9 16L2.5 12.5V5.5L9 2Z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
                <path d="M9 7L11.5 8.5V11.5L9 13L6.5 11.5V8.5L9 7Z" fill="white"/>
              </svg>
            </div>
            <div>
              <p className="font-extrabold text-[18px] tracking-tight leading-none text-slate-900">
                SkillForge
              </p>
              <p className="text-[9px] font-bold tracking-[0.2em] text-slate-500 uppercase mt-[1px]">
                Enterprise
              </p>
            </div>
          </Link>

          {/* ── Desktop links ─────────────── */}
          <ul className="hidden lg:flex items-center gap-6" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="flex items-center text-[14px] font-semibold text-slate-700 hover:text-blue-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* ── Desktop right-side actions ────────────────── */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#login"
              className="text-[14px] font-bold text-slate-800 hover:text-blue-600 transition-colors"
            >
              Log In
            </a>
            <a
              href="#lead-form"
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg text-[14px] font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/20"
            >
              Book a Free Demo
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* ── Mobile hamburger ─────────────────────────── */}
          <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((o) => !o)}
            className="lg:hidden ml-auto w-10 h-10 rounded-lg flex items-center justify-center hover:bg-slate-100"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </nav>
      </header>

      {/* ── Mobile Drawer ─────────────────────────────────────── */}
      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={closeDrawer} />
          <aside className="absolute top-0 right-0 bottom-0 w-72 bg-white shadow-xl flex flex-col p-6">
            <div className="flex items-center justify-between mb-8">
              <span className="font-extrabold text-[18px] text-slate-900">SkillForge</span>
              <button onClick={closeDrawer} className="w-8 h-8 flex items-center justify-center text-slate-500 hover:bg-slate-100 rounded-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <nav className="flex-1 overflow-y-auto" aria-label="Mobile menu">
              <ul className="space-y-4">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} onClick={closeDrawer} className="flex items-center justify-between text-base font-semibold text-slate-700">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto space-y-3 pt-6 border-t border-slate-100">
              <a href="#login" onClick={closeDrawer} className="block w-full py-3 text-center text-sm font-bold text-slate-800 border border-slate-200 rounded-xl">
                Log In
              </a>
              <a href="#lead-form" onClick={closeDrawer} className="block w-full py-3 text-center text-sm font-bold text-white bg-blue-600 rounded-xl shadow-md">
                Book a Free Demo
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* Spacer to push content down below the floating nav */}
      <div className="h-[72px] w-full" aria-hidden />
    </>
  );
}
