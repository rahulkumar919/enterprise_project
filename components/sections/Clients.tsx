import Container from "@/components/ui/Container";

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-16 lg:py-24 bg-white border-b border-border">
      <Container>
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 id="clients-heading" className="text-3xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-slate-900 mb-4 tracking-tight">
            Our Proven <span className="text-blue-500">Partnerships</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Successful Collaborations With the{" "}
            <span className="text-blue-600 font-semibold">Industry's Best</span>
          </p>
        </div>

        {/* Logo row */}
        <div className="flex items-center justify-center flex-wrap gap-12 sm:gap-16 lg:gap-24">
          
          {/* Reliance */}
          <div className="flex flex-col items-center justify-center transition-transform hover:scale-105 duration-300">
            <div className="text-[#C6A24D] mb-1">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 14.5c-2.49 0-4.5-2.01-4.5-4.5S9.51 7.5 12 7.5s4.5 2.01 4.5 4.5-2.01 4.5-4.5 4.5z"/>
              </svg>
            </div>
            <span className="font-serif text-[26px] leading-none text-[#231F20]">Reliance</span>
            <span className="text-[11px] text-[#58595B]">Industries Limited</span>
          </div>

          {/* HCL */}
          <span className="font-sans text-[40px] font-black italic text-[#0074C8] tracking-tighter transition-transform hover:scale-105 duration-300">HCL</span>

          {/* IBM */}
          <span 
            className="font-sans text-[50px] font-black tracking-wider leading-none transition-transform hover:scale-105 duration-300" 
            style={{ 
              backgroundImage: 'repeating-linear-gradient(0deg, #0F62FE, #0F62FE 3.5px, transparent 3.5px, transparent 6px)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent' 
            }}
          >
            IBM
          </span>

          {/* CRIF */}
          <div className="flex flex-col items-center justify-center mt-2 transition-transform hover:scale-105 duration-300">
            <div className="relative">
              <span className="absolute -top-3 left-1.5 text-[#F28E2B]">
                <svg width="18" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414L24 12zM2.828 12l4.243 4.243-1.414 1.414L0 12l5.657-5.657L7.07 7.757 2.828 12zm6.96 9H7.66l6.552-18h2.128L9.788 21z"/></svg>
              </span>
              <span className="font-sans text-[40px] font-black italic text-[#004B87] tracking-tighter leading-none">CRIF</span>
            </div>
            <span className="text-[9px] italic text-[#004B87] font-semibold mt-1">Together to the next level</span>
          </div>

          {/* ADP */}
          <span className="font-sans text-[54px] font-black text-[#D32729] tracking-tighter leading-none transition-transform hover:scale-105 duration-300">ADP</span>

          {/* Bayer */}
          <div className="relative flex items-center justify-center w-[75px] h-[75px] rounded-full border-[3px] border-[#0091DF] shadow-sm transition-transform hover:scale-105 duration-300">
            <div className="absolute inset-0 rounded-full border-[3px] border-[#65B32E] rounded-br-none rounded-tl-none opacity-80" />
            <div className="relative z-10 flex flex-col items-center justify-center text-[11px] font-bold text-[#00142A] leading-[1.05] tracking-widest mt-0.5">
              <span>B</span>
              <span>A</span>
              <div className="flex w-full justify-center my-[1.5px]">
                <span className="-ml-1">B</span><span>A</span><span className="text-[#0091DF]">Y</span><span>E</span><span className="-mr-1">R</span>
              </div>
              <span>E</span>
              <span>R</span>
            </div>
          </div>

        </div>

      </Container>
    </section>
  );
}
