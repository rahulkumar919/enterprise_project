import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { VALUE_PROPS } from "@/lib/constants";

export default function ValueProps() {
  return (
    <section
      id="value-props"
      aria-labelledby="value-props-heading"
      className="py-20 lg:py-28 bg-bg relative overflow-hidden"
    >
      {/* Subtle background blobs */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[400px] rounded-full bg-brand-100/30 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-accent-teal/10 blur-3xl" />
      </div>

      <Container>
        {/* Heading */}
        <SectionHeading
          tag="Why SkillForge"
          title="Everything your L&D team"
          highlight="actually needs."
          subtitle="We didn't build a course catalogue. We built the infrastructure around it — so your programs run smoothly, your learners stay engaged, and your leadership sees results."
          center
        />

        {/* Cards grid */}
        <div
          role="list"
          aria-label="Value propositions"
          className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 relative z-10"
        >
          {VALUE_PROPS.map((vp, i) => (
            <div
              key={i}
              role="listitem"
              className="group relative flex flex-col gap-4 p-6 rounded-2xl bg-white border border-border hover:border-brand-200 transition-all duration-300 card-shadow"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              {/* Gradient top accent line that grows on hover */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-brand-500 to-accent-teal scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
              />

              {/* Icon bubble */}
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center text-2xl group-hover:bg-brand-600 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/30 transition-all duration-300"
              >
                <span className="transition-all duration-300">{vp.icon}</span>
              </div>

              {/* Copy */}
              <div className="flex-1">
                <h3 className="text-base font-bold text-text-base mb-2 group-hover:text-brand-700 transition-colors">
                  {vp.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {vp.description}
                </p>
              </div>

              {/* Hover arrow */}
              <span
                aria-hidden="true"
                className="text-brand-500 text-sm font-semibold flex items-center gap-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
              >
                Learn more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
