import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      aria-label="Hero — SkillForge Enterprise"
      className="relative pt-2 pb-8 lg:pt-4 lg:pb-10 overflow-hidden"
      style={{
        background: "linear-gradient(160deg, #f0f6ff 0%, #ffffff 40%, #e0f2fe 100%)",
      }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6 lg:gap-8 items-center mb-4">
          
          {/* ── LEFT: Copy & CTAs ─────────────────────────────────── */}
          <div className="max-w-2xl">
            
            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 mb-4">
              <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              <span className="text-xs font-bold text-blue-700 tracking-wider uppercase">
                AI-Powered Learning Platform
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.1] tracking-tight text-slate-900 mb-3">
              Build a High-Performing Workforce with{" "}
              <span className="relative inline-block text-blue-600 pb-2">
                AI-Powered Learning.
                {/* Wavy underline matching mockup */}
                <svg className="absolute bottom-0 left-0 w-full h-3 text-blue-600" viewBox="0 0 100 12" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M0,6 Q10,0 20,6 T40,6 T60,6 T80,6 T100,6" />
                </svg>
              </span>
            </h1>

            {/* Sub-copy */}
            <p className="text-base lg:text-lg text-slate-600 leading-relaxed max-w-xl mb-6">
              Upskill, engage, and empower your teams with personalized learning paths, real-time analytics, certifications, and enterprise-grade reporting — all in one platform.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-2">
              <a
                href="#lead-form"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-[15px] font-bold text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
              >
                Start Free Trial
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>

              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-[15px] font-bold text-slate-800 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors shadow-sm"
              >
                <div className="w-6 h-6 rounded-full border border-blue-600 flex items-center justify-center text-blue-600">
                  <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M4.018 14L14.41 9 4.018 4v10z" />
                  </svg>
                </div>
                Watch Demo
              </a>
            </div>

          </div>

          {/* ── RIGHT: Image ─────────────────────────────────── */}
          <div className="relative self-center lg:self-start lg:mt-4">
            {/* Soft glow behind image */}
            <div className="absolute inset-0 bg-blue-400/20 blur-3xl rounded-full" />
            
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl">
              <Image
                src="/hero-professionals.png"
                alt="Enterprise learning professionals"
                width={800}
                height={600}
                className="w-full object-cover object-top aspect-[16/11] max-h-[300px] lg:max-h-[380px]"
                priority
              />
            </div>
          </div>

        </div>

        {/* ── MIDDLE: Trusted Companies ─────────────────────────── */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-500 mb-3 text-center">Trusted by leading companies</p>
          <div className="flex items-center justify-center flex-wrap gap-10 lg:gap-16 transition-all duration-500">
            
            {/* Reliance */}
            <div className="flex flex-col items-center justify-center">
              <div className="text-[#C6A24D] mb-1">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z"/>
                </svg>
              </div>
              <span className="font-serif text-[22px] leading-none text-[#231F20]">Reliance</span>
              <span className="text-[10px] text-[#58595B]">Industries Limited</span>
            </div>

            {/* HCL */}
            <span className="font-sans text-[32px] font-black italic text-[#0074C8] tracking-tighter">HCL</span>

            {/* IBM */}
            <span 
              className="font-sans text-[40px] font-black tracking-wider leading-none" 
              style={{ 
                backgroundImage: 'repeating-linear-gradient(0deg, #0F62FE, #0F62FE 3px, transparent 3px, transparent 5px)', 
                WebkitBackgroundClip: 'text', 
                WebkitTextFillColor: 'transparent' 
              }}
            >
              IBM
            </span>

            {/* CRIF */}
            <div className="flex flex-col items-center justify-center mt-2">
              <div className="relative">
                <span className="absolute -top-3 left-1 text-[#F28E2B]">
                  <svg width="16" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414L24 12zM2.828 12l4.243 4.243-1.414 1.414L0 12l5.657-5.657L7.07 7.757 2.828 12zm6.96 9H7.66l6.552-18h2.128L9.788 21z"/></svg>
                </span>
                <span className="font-sans text-[32px] font-black italic text-[#004B87] tracking-tighter leading-none">CRIF</span>
              </div>
              <span className="text-[8px] italic text-[#004B87] font-semibold mt-1">Together to the next level</span>
            </div>

            {/* ADP */}
            <span className="font-sans text-[42px] font-black text-[#D32729] tracking-tighter leading-none">ADP</span>

            {/* Bayer */}
            <div className="relative flex items-center justify-center w-[60px] h-[60px] rounded-full border-[3px] border-[#0091DF] shadow-sm">
              <div className="absolute inset-0 rounded-full border-[3px] border-[#65B32E] rounded-br-none rounded-tl-none opacity-80" />
              <div className="relative z-10 flex flex-col items-center justify-center text-[9px] font-bold text-[#00142A] leading-[1.05] tracking-widest mt-0.5">
                <span>B</span>
                <span>A</span>
                <div className="flex w-full justify-center my-[1px]">
                  <span className="-ml-1">B</span><span>A</span><span className="text-[#0091DF]">Y</span><span>E</span><span className="-mr-1">R</span>
                </div>
                <span>E</span>
                <span>R</span>
              </div>
            </div>

          </div>
        </div>

        {/* ── BOTTOM: Features Row ──────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-10 border-t border-slate-200/60">
          
          {/* Feature 1 */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Personalized Learning</h3>
              <p className="text-sm text-slate-500 leading-relaxed">AI-driven paths tailored to individual goals.</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Real-time Analytics</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Track progress and measure impact instantly.</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Enterprise Security</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Bank-level security and compliance guaranteed.</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-1">Scalable Platform</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Built to grow with your organization.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
