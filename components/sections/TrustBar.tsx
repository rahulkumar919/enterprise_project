import Container from "@/components/ui/Container";
import { TRUST_LOGOS } from "@/lib/constants";

export default function TrustBar() {
  return (
    <section
      id="trust-bar"
      aria-label="Partner and university logos"
      className="bg-white border-y border-border py-10 overflow-hidden"
    >
      <Container>
        {/* Label */}
        <p className="text-center text-xs font-semibold tracking-widest uppercase text-text-muted/60 mb-7">
          Trusted by leading organisations &amp; academic partners
        </p>

        {/* Marquee Container */}
        <div className="relative w-full overflow-hidden mt-2">
          {/* Fading edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling track */}
          <div
            role="list"
            aria-label="Partner logos (placeholder)"
            className="flex items-center gap-6 w-max animate-marquee hover:[animation-play-state:paused]"
          >
            {/* Double the array for seamless scrolling */}
            {[...TRUST_LOGOS, ...TRUST_LOGOS].map((logo, i) => (
              <div
                key={i}
                role="listitem"
                aria-label={`${logo.label} — placeholder logo`}
                className="group relative flex items-center justify-center w-40 h-16 rounded-xl border border-border bg-white hover:border-brand-300 hover:shadow-lg transition-all duration-300 flex-shrink-0"
              >
                {/* Placeholder icon */}
                <svg
                  className="w-5 h-5 text-brand-300 group-hover:text-brand-500 transition-colors mr-2 flex-shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
                <span className="text-sm font-bold text-text-muted/60 group-hover:text-text-base transition-colors">
                  {logo.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Note */}
        <p className="text-center mt-6 text-xs text-text-muted/50">
          ↑ Logo boxes above are placeholder UI — replace with real partner
          assets before launch.
        </p>
      </Container>
    </section>
  );
}
