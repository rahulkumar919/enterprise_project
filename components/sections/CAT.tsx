import Container from "@/components/ui/Container";
import { CAT_STEPS } from "@/lib/constants";

export default function CAT() {
  return (
    <section
      id="cat"
      aria-labelledby="cat-heading"
      className="py-20 lg:py-28 bg-white overflow-hidden"
    >
      <Container>
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 id="cat-heading" className="text-3xl sm:text-4xl font-extrabold text-text-base">
            How We <span className="text-gradient">Deliver Results</span> That Matter?
          </h2>
          <p className="mt-3 text-text-muted text-base">
            A Structured Three-Step Approach to{" "}
            <span className="text-brand-600 font-semibold">Skill Development</span>
          </p>
        </div>

        {/* ── Desktop: overlapping circles like reference ─────── */}
        <div className="hidden md:flex items-center justify-center mb-16">
          <div className="relative flex items-center">
            {CAT_STEPS.map((step, i) => (
              <div key={i} className="relative" style={{ marginLeft: i > 0 ? "-40px" : "0" }}>
                {/* Outer ring */}
                <div
                  className="relative w-[220px] h-[220px] rounded-full flex flex-col items-center justify-center text-center p-8 border-[3px] bg-white transition-all duration-300 hover:scale-105 hover:z-10 cursor-default"
                  style={{
                    borderColor: step.color,
                    boxShadow: `0 8px 32px ${step.color}20`,
                    zIndex: CAT_STEPS.length - i,
                  }}
                >
                  {/* Inner decorative ring */}
                  <div
                    className="absolute inset-4 rounded-full opacity-5"
                    style={{ background: step.color }}
                  />

                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-3 border-2"
                    style={{
                      borderColor: step.color,
                      color: step.color,
                      background: `${step.color}12`,
                    }}
                  >
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-extrabold text-text-base">{step.title}</h3>
                  <p className="text-xs text-text-muted mt-1.5 leading-relaxed">{step.description}</p>

                  {/* Connector dot on edge */}
                  {i < CAT_STEPS.length - 1 && (
                    <div
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 rounded-full border-[3px] border-white z-20"
                      style={{ background: step.color }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile: vertical stack ────────────────────────── */}
        <div className="md:hidden space-y-6 mb-12">
          {CAT_STEPS.map((step, i) => (
            <div
              key={i}
              className="flex items-start gap-5 p-6 rounded-2xl border-l-4 bg-white shadow-sm"
              style={{ borderLeftColor: step.color }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{ background: `${step.color}15`, color: step.color, border: `2px solid ${step.color}` }}
              >
                {step.icon}
              </div>
              <div>
                <h3 className="font-extrabold text-text-base text-base mb-1">{step.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom callout */}
        <div className="text-center">
          <div className="inline-flex items-center gap-6 px-8 py-5 rounded-2xl bg-brand-50 border border-brand-200">
            {CAT_STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-extrabold text-white"
                  style={{ background: step.color }}
                >
                  {step.letter}
                </div>
                <span className="text-sm font-bold text-text-base">{step.title}</span>
                {i < CAT_STEPS.length - 1 && (
                  <span className="text-brand-300 ml-3" aria-hidden>→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
