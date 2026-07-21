import Container from "@/components/ui/Container";
import { STATS } from "@/lib/constants";

export default function Stats() {
  return (
    <section
      id="stats"
      aria-labelledby="stats-heading"
      className="py-20 lg:py-24 bg-white"
    >
      <Container>
        {/* Heading — matches reference "Our Track Record" */}
        <div className="text-center mb-14">
          <h2 id="stats-heading" className="text-3xl sm:text-4xl font-extrabold text-text-base">
            Our <span className="text-gradient">Track Record</span>
          </h2>
          <p className="mt-3 text-text-muted text-base">
            The Numbers Behind{" "}
            <span className="text-brand-600 font-semibold">Our Success</span>
          </p>
        </div>

        {/* 3-col stat grid — matches reference exactly */}
        <div
          role="list"
          aria-label="Key statistics (placeholder data)"
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border border border-border rounded-2xl overflow-hidden shadow-sm"
        >
          {STATS.map((stat, i) => (
            <div
              key={i}
              role="listitem"
              className="group relative flex flex-col items-center text-center px-8 py-12 bg-white hover:bg-brand-50/50 transition-all duration-300"
            >
              {/* Value bubble — matches reference oval style */}
              <div
                className="mb-5 px-8 py-4 rounded-full text-3xl sm:text-4xl font-extrabold text-brand-700 group-hover:scale-105 transition-transform duration-300"
                style={{
                  background: "linear-gradient(135deg, #dbe8ff 0%, #e0f2fe 100%)",
                }}
              >
                {stat.value}
              </div>

              {/* Label */}
              <p className="text-sm font-bold text-text-base leading-snug max-w-[180px]">
                {stat.label}
              </p>

              {/* Placeholder note */}
              {stat.note && (
                <span className="mt-3 text-[10px] px-2 py-0.5 rounded-full bg-amber-100 border border-amber-200 text-amber-700 font-medium uppercase tracking-wide">
                  {stat.note}
                </span>
              )}

              {/* Bottom hover accent */}
              <div
                aria-hidden
                className="absolute bottom-0 left-1/4 right-1/4 h-[3px] rounded-full bg-gradient-to-r from-brand-500 to-accent-teal scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
