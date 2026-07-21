"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import { FAQS } from "@/lib/constants";

function FAQItem({ question, answer, isOpen, onToggle }: {
  question: string; answer: string; isOpen: boolean; onToggle: () => void;
}) {
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
      isOpen ? "border-brand-300 shadow-md shadow-brand-500/10" : "border-border hover:border-brand-200"
    } bg-white`}>
      <button
        type="button"
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
        onClick={onToggle}
        aria-expanded={isOpen}
      >
        <span className={`text-sm sm:text-base font-semibold leading-snug transition-colors ${isOpen ? "text-brand-700" : "text-text-base"}`}>
          {question}
        </span>
        {/* Plus / Minus icon */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-brand-600 rotate-180" : "bg-brand-50 border border-brand-200"
        }`}>
          {isOpen ? (
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
            </svg>
          ) : (
            <svg className="w-4 h-4 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14M5 12h14" />
            </svg>
          )}
        </div>
      </button>

      {/* Answer */}
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}>
        <p className="px-6 pb-5 text-sm text-text-muted leading-relaxed border-t border-border pt-4">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQs() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-heading"
      className="py-20 lg:py-28 bg-bg relative overflow-hidden"
    >
      {/* Blobs */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-100/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-teal/10 blur-3xl" />
      </div>

      <Container>
        <div className="max-w-3xl mx-auto">
          {/* Heading */}
          <div className="text-center mb-12">
            <span className="inline-block mb-3 px-3 py-1 text-xs font-bold tracking-widest uppercase rounded-full bg-brand-100 text-brand-700">
              FAQs
            </span>
            <h2 id="faqs-heading" className="text-3xl sm:text-4xl font-extrabold text-text-base">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="mt-3 text-text-muted">
              Everything you need to know about getting started with SkillForge.
            </p>
          </div>

          {/* Accordion */}
          <div className="space-y-3 relative z-10">
            {FAQS.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-sm text-text-muted mb-4">
              Still have questions? We're happy to help.
            </p>
            <a
              href="#lead-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/25"
              style={{ background: "linear-gradient(135deg, #2060f0, #1a4ed8)" }}
            >
              Talk to Our Team →
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
