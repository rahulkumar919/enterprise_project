import Container from "@/components/ui/Container";
import { EDGE_FEATURES } from "@/lib/constants";

export default function AccredianEdge() {
  return (
    <section
      id="accredian-edge"
      aria-labelledby="edge-heading"
      className="py-20 lg:py-32 bg-white relative overflow-hidden"
    >
      <Container>
        {/* ── Heading ────────────────────────────────────────────── */}
        <div className="text-center mb-24">
          <h2 id="edge-heading" className="text-4xl sm:text-5xl font-extrabold text-slate-900">
            The <span className="text-blue-600">Accredian Edge</span>
          </h2>
          <p className="mt-4 text-slate-600 text-lg sm:text-xl font-medium">
            Key Aspects of <span className="text-blue-600">Our Strategic Training</span>
          </p>
        </div>

        {/* ── Timeline Container ─────────────────────────────────── */}
        {/* We use overflow-x-auto so it scrolls on mobile, but fits on huge screens */}
        <div className="relative w-full max-w-7xl mx-auto overflow-x-auto pb-12 hide-scrollbar">
          <div className="min-w-[1200px] relative">
            
            {/* The underlying dashed connecting line (straight, to anchor the circles) */}
            <div 
              className="absolute top-1/2 left-0 w-full h-[2px] -translate-y-1/2 border-t-2 border-dashed border-slate-300 z-0" 
              aria-hidden
            />

            {/* The Nodes Grid */}
            <div className="relative z-10 flex items-center justify-between">
              {EDGE_FEATURES.map((feature, i) => {
                const isUp = i % 2 === 0;
                // Colors match the image's alternating pattern (Light blue for first, dark blue for rest, but let's make it look premium with gradients)
                const isFirst = i === 0;
                const circleBg = isFirst ? "bg-cyan-500" : "bg-blue-700";
                const iconColor = "text-white";
                
                return (
                  <div key={i} className="relative flex flex-col items-center w-[150px]">
                    
                    {/* Top Content Area */}
                    <div className="h-[140px] flex flex-col justify-end pb-4 w-full relative">
                      {isUp && (
                        <div className="text-center animate-fade-up">
                          <h3 className="font-bold text-slate-900 text-sm mb-2">{feature.title}</h3>
                          <p className="text-xs text-slate-600 leading-snug">{feature.description}</p>
                          {/* Connector Line down to circle */}
                          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[2px] h-4 bg-blue-400" />
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-500" />
                        </div>
                      )}
                    </div>

                    {/* The Circle Node */}
                    <div className="relative flex items-center justify-center w-full my-2">
                      {/* Outer white thick border with shadow */}
                      <div className="w-24 h-24 rounded-full bg-white shadow-[0_10px_25px_rgba(0,0,0,0.15)] flex items-center justify-center relative z-20 hover:scale-110 transition-transform duration-300">
                        {/* Inner colored circle */}
                        <div className={`w-20 h-20 rounded-full ${circleBg} flex items-center justify-center text-3xl shadow-inner`}>
                          <span className={iconColor}>{feature.icon}</span>
                        </div>
                      </div>

                      {/* Double Chevron Arrow pointing right (between circles, except the last one) */}
                      {i < EDGE_FEATURES.length - 1 && (
                        <div className="absolute -right-[45px] z-10 text-slate-300/80 flex">
                          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                          </svg>
                        </div>
                      )}
                    </div>

                    {/* Bottom Content Area */}
                    <div className="h-[140px] flex flex-col justify-start pt-4 w-full relative">
                      {!isUp && (
                        <div className="text-center animate-fade-up">
                          {/* Connector Line up to circle */}
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[2px] h-4 bg-blue-700" />
                          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-blue-800" />
                          
                          <h3 className="font-bold text-slate-900 text-sm mt-2 mb-2">{feature.title}</h3>
                          <p className="text-xs text-slate-600 leading-snug">{feature.description}</p>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
            
          </div>
        </div>
      </Container>
    </section>
  );
}
