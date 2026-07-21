import Container from "@/components/ui/Container";

export default function TrustBar() {
  const LOGOS = [
    // Reliance
    <div key="rel" className="flex flex-col items-center justify-center min-w-[120px]">
      <div className="text-[#C6A24D] mb-1">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z"/>
        </svg>
      </div>
      <span className="font-serif text-[22px] leading-none text-[#231F20]">Reliance</span>
      <span className="text-[10px] text-[#58595B]">Industries Limited</span>
    </div>,

    // HCL
    <span key="hcl" className="font-sans text-[36px] font-black italic text-[#0074C8] tracking-tighter min-w-[100px] text-center">HCL</span>,

    // IBM
    <span key="ibm"
      className="font-sans text-[44px] font-black tracking-wider leading-none min-w-[100px] text-center" 
      style={{ 
        backgroundImage: 'repeating-linear-gradient(0deg, #0F62FE, #0F62FE 3px, transparent 3px, transparent 5px)', 
        WebkitBackgroundClip: 'text', 
        WebkitTextFillColor: 'transparent' 
      }}
    >
      IBM
    </span>,

    // CRIF
    <div key="crif" className="flex flex-col items-center justify-center mt-2 min-w-[120px]">
      <div className="relative">
        <span className="absolute -top-3 left-1 text-[#F28E2B]">
          <svg width="16" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414L24 12zM2.828 12l4.243 4.243-1.414 1.414L0 12l5.657-5.657L7.07 7.757 2.828 12zm6.96 9H7.66l6.552-18h2.128L9.788 21z"/></svg>
        </span>
        <span className="font-sans text-[36px] font-black italic text-[#004B87] tracking-tighter leading-none">CRIF</span>
      </div>
      <span className="text-[8px] italic text-[#004B87] font-semibold mt-1">Together to the next level</span>
    </div>,

    // ADP
    <span key="adp" className="font-sans text-[48px] font-black text-[#D32729] tracking-tighter leading-none min-w-[100px] text-center">ADP</span>,

    // Bayer
    <div key="bayer" className="relative flex items-center justify-center w-[65px] h-[65px] rounded-full border-[3px] border-[#0091DF] shadow-sm min-w-[65px]">
      <div className="absolute inset-0 rounded-full border-[3px] border-[#65B32E] rounded-br-none rounded-tl-none opacity-80" />
      <div className="relative z-10 flex flex-col items-center justify-center text-[10px] font-bold text-[#00142A] leading-[1.05] tracking-widest mt-0.5">
        <span>B</span>
        <span>A</span>
        <div className="flex w-full justify-center my-[1px]">
          <span className="-ml-1">B</span><span>A</span><span className="text-[#0091DF]">Y</span><span>E</span><span className="-mr-1">R</span>
        </div>
        <span>E</span>
        <span>R</span>
      </div>
    </div>
  ];

  return (
    <section
      id="trust-bar"
      aria-label="Partner and university logos"
      className="bg-white border-y border-slate-200/60 py-10 overflow-hidden"
    >
      <Container>
        {/* Label */}
        <p className="text-center text-xs font-bold tracking-widest uppercase text-slate-400 mb-8">
          Trusted by leading organisations &amp; academic partners
        </p>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden">
          {/* Fading edges for smooth entry/exit */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          {/* Scrolling track */}
          <div
            role="list"
            aria-label="Partner logos"
            className="flex items-center w-max animate-marquee hover:[animation-play-state:paused]"
          >
            {/* Repeat the logos array 3 times to ensure seamless infinite scrolling */}
            {[...LOGOS, ...LOGOS, ...LOGOS].map((logo, i) => (
              <div
                key={i}
                role="listitem"
                className="flex items-center justify-center px-10 sm:px-14 flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
