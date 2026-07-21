"use client";

import { useState, useEffect, useCallback } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <button
      onClick={scrollToTop}
      aria-label="Back to top of page"
      id="back-to-top"
      className={`fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-brand-600 text-white shadow-lg flex items-center justify-center
        hover:bg-brand-700 hover:shadow-xl hover:-translate-y-1
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600
        transition-all duration-300 ${
          visible
            ? "opacity-100 scale-100 pointer-events-auto"
            : "opacity-0 scale-75 pointer-events-none"
        }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M9 13V5M5 9l4-4 4 4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
