import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      {/* Background */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(61,126,255,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(6,182,212,0.04) 0%, transparent 60%)",
          }}
        />
      </div>

      <Container>
        {/* Heading */}
        <SectionHeading
          tag="The Process"
          title="From first call to"
          highlight="measurable impact."
          subtitle="No six-month implementation cycles. No generic rollouts. Here's how a typical enterprise engagement looks from start to scale."
          center
        />

        {/* ── Desktop: horizontal timeline ───────────────────── */}
        <div className="mt-16 hidden lg:block">
          <div
            role="list"
            aria-label="How it works — process steps"
            className="relative flex items-start"
          >
            {/* Full-width dashed connector underneath all steps */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-[calc(12.5%)] right-[calc(12.5%)] h-px"
              style={{
                background: "linear-gradient(90deg, #3d7eff 0%, #06b6d4 100%)",
                opacity: 0.2,
              }}
            />

            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.step}
                role="listitem"
                className="flex-1 group px-4"
              >
                <div className="flex flex-col items-center text-center">
                  {/* Number bubble */}
                  <div className="relative mb-6 z-10">
                    {/* Outer glow ring */}
                    <div className="absolute inset-0 rounded-full bg-brand-600/10 scale-[1.6] group-hover:bg-brand-600/20 transition-all duration-500" />
                    {/* Main bubble */}
                    <div
                      className="relative w-14 h-14 rounded-full flex items-center justify-center text-xl font-extrabold text-white shadow-lg shadow-brand-500/30 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-brand-500/40 transition-all duration-300"
                      style={{
                        background: `linear-gradient(135deg, #2060f0 0%, ${i % 2 === 0 ? "#06b6d4" : "#7c3aed"} 100%)`,
                      }}
                    >
                      {step.step}
                    </div>
                    {/* Pulse animation dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-accent-teal border-2 border-white opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-300"
                    />
                  </div>

                  <h3 className="text-base font-bold text-text-base mb-2 group-hover:text-brand-700 transition-colors duration-200">
                    {step.title}
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed max-w-[190px]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile: vertical timeline ───────────────────────── */}
        <ol
          aria-label="How it works — process steps"
          className="lg:hidden mt-12 space-y-0"
        >
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.step} className="flex gap-5 group">
              {/* Left: number + line */}
              <div className="flex flex-col items-center">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-extrabold text-white flex-shrink-0 shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform duration-300"
                  style={{
                    background: `linear-gradient(135deg, #2060f0, ${i % 2 === 0 ? "#06b6d4" : "#7c3aed"})`,
                  }}
                >
                  {step.step}
                </div>
                {/* Vertical line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="flex-1 w-[2px] bg-gradient-to-b from-brand-300 to-transparent my-2 min-h-[48px]" />
                )}
              </div>

              {/* Right: content */}
              <div className="pb-10 pt-1">
                <h3 className="text-base font-bold text-text-base mb-1.5 group-hover:text-brand-700 transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Bottom CTA nudge */}
        <div className="mt-14 text-center">
          <a
            href="#lead-form"
            className="inline-flex items-center gap-2 text-brand-600 font-semibold text-sm border border-brand-200 bg-brand-50 px-5 py-2.5 rounded-full hover:bg-brand-600 hover:text-white hover:border-brand-600 hover:gap-3 transition-all duration-300"
            aria-label="Start with a discovery call — go to contact form"
          >
            Ready to start with a discovery call?
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
