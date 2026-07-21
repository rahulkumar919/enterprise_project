import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default function CTABanner() {
  return (
    <section
      id="cta-banner"
      aria-labelledby="cta-banner-heading"
      className="py-20 lg:py-28 bg-bg"
    >
      <Container>
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-16 lg:px-20 lg:py-24 text-center"
          style={{
            background: "linear-gradient(135deg, #0f172a 0%, #1e3580 35%, #2060f0 65%, #0891b2 100%)",
          }}
        >
          {/* Animated background elements */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            {/* Blobs */}
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 blur-3xl animate-blob" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-accent-teal/20 blur-3xl animate-blob delay-700" />
            <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-brand-500/20 blur-3xl animate-blob delay-300" />

            {/* Subtle dot grid */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            {/* Glow circles decorative */}
            <div className="absolute top-10 right-1/4 w-2 h-2 rounded-full bg-white/30 animate-pulse" />
            <div className="absolute bottom-10 left-1/3 w-1.5 h-1.5 rounded-full bg-accent-teal/60 animate-pulse delay-300" />
            <div className="absolute top-1/3 left-10 w-1 h-1 rounded-full bg-white/20 animate-pulse delay-500" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-2xl mx-auto">
            {/* Tag */}
            <span className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/85 text-xs font-semibold tracking-widest uppercase backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-teal animate-pulse" />
              Get Started Today
            </span>

            {/* Heading */}
            <h2
              id="cta-banner-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight"
            >
              Let&apos;s build your team&apos;s{" "}
              <span className="relative inline-block">
                learning program.
                {/* Underline accent */}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-gradient-to-r from-accent-teal to-brand-400 opacity-80"
                />
              </span>
            </h2>

            {/* Sub-copy */}
            <p className="mt-6 text-lg text-white/70 leading-relaxed">
              Whether you&apos;re upskilling 50 people or 5,000, our team will help
              you design a program that fits your org — not the other way around.
              No commitment required for the first call.
            </p>

            {/* CTA buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                as="a"
                href="#lead-form"
                size="lg"
                className="bg-white text-brand-700 hover:bg-brand-50 shadow-2xl shadow-black/20 hover:shadow-white/20 hover:-translate-y-1 border-0 transition-all duration-300"
                id="cta-banner-primary"
                aria-label="Talk to us — go to the contact form"
              >
                Talk to Us →
              </Button>
              <Button
                as="a"
                href="#how-it-works"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/60 backdrop-blur-sm transition-all duration-300"
                id="cta-banner-secondary"
                aria-label="See how SkillForge works"
              >
                See the Process
              </Button>
            </div>

            {/* Trust micro-copy */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/55">
              {[
                "No credit card required",
                "Response within 24 hours",
                "Free discovery call",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-accent-teal" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
