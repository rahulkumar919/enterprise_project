import Container from "@/components/ui/Container";
import { EDGE_FEATURES } from "@/lib/constants";

export default function AccredianEdge() {
  return (
    <section
      id="accredian-edge"
      aria-labelledby="edge-heading"
      className="py-20 lg:py-28 bg-bg relative overflow-hidden"
    >
      {/* Background blobs */}
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-accent-teal/10 blur-3xl" />
      </div>

      <Container>
        {/* Heading — mirrors reference exactly */}
        <div className="text-center mb-16">
          <h2 id="edge-heading" className="text-3xl sm:text-4xl font-extrabold text-text-base">
            The <span className="text-gradient">SkillForge Edge</span>
          </h2>
          <p className="mt-3 text-text-muted text-base">
            Key Aspects of{" "}
            <span className="text-brand-600 font-semibold">Our Strategic Training</span>
          </p>
        </div>

        {/* Top: 4-col text features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 relative z-10">
          {EDGE_FEATURES.slice(0, 4).map((f, i) => (
            <div
              key={i}
              className="group relative p-6 rounded-2xl bg-white border border-border hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10 transition-all duration-300 card-shadow"
            >
              {/* Top accent */}
              <div className="absolute top-0 left-6 right-6 h-[2px] rounded-full bg-gradient-to-r from-brand-500 to-accent-teal scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

              <div className="w-11 h-11 rounded-xl bg-brand-50 border border-brand-100 flex items-center justify-center text-2xl mb-4 group-hover:bg-brand-600 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand-500/30 transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="font-bold text-text-base text-sm mb-2 group-hover:text-brand-700 transition-colors">
                {f.title}
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>

        {/* Bottom: circular icon flow — matches reference visual */}
        <div className="relative z-10">
          <p className="text-center text-sm font-semibold text-text-muted mb-10 tracking-wide uppercase">
            Our Proven Approach to{" "}
            <span className="text-brand-600">Learning Excellence</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-0">
            {EDGE_FEATURES.map((f, i) => (
              <div key={i} className="flex items-center">
                {/* Circle icon node */}
                <div className="group flex flex-col items-center">
                  {/* Label above (alternating top/bottom for visual interest) */}
                  {i % 2 === 0 && (
                    <p className="text-xs font-bold text-text-base mb-3 text-center max-w-[80px] leading-tight opacity-80">
                      {f.title.split(" ")[0]}
                    </p>
                  )}
                  {i % 2 !== 0 && <div className="mb-3 h-[18px]" />}

                  {/* The circle */}
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-2xl border-[3px] border-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${
                        i % 3 === 0 ? "#2060f0,#1a4ed8"
                        : i % 3 === 1 ? "#1a4ed8,#0891b2"
                        : "#0891b2,#7c3aed"
                      })`,
                      boxShadow: "0 4px 20px rgba(32,96,240,0.25)",
                    }}
                  >
                    <span className="text-xl">{f.icon}</span>
                  </div>

                  {i % 2 !== 0 && (
                    <p className="text-xs font-bold text-text-base mt-3 text-center max-w-[80px] leading-tight opacity-80">
                      {f.title.split(" ")[0]}
                    </p>
                  )}
                  {i % 2 === 0 && <div className="mt-3 h-[18px]" />}
                </div>

                {/* Arrow connector */}
                {i < EDGE_FEATURES.length - 1 && (
                  <div className="flex items-center mx-1 sm:mx-2 text-brand-300" aria-hidden>
                    <svg className="hidden sm:block w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                    <svg className="sm:hidden w-5 h-5 rotate-90" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
