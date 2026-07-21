import Container from "@/components/ui/Container";
import { CLIENT_LOGOS } from "@/lib/constants";

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-heading" className="py-16 lg:py-20 bg-white border-b border-border">
      <Container>
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 id="clients-heading" className="text-3xl sm:text-4xl font-extrabold text-text-base">
            Our Proven <span className="text-gradient">Partnerships</span>
          </h2>
          <p className="mt-3 text-text-muted text-base">
            Successful Collaborations With the{" "}
            <span className="text-brand-600 font-semibold">Industry's Best</span>
          </p>
        </div>

        {/* Logo grid */}
        <div
          role="list"
          aria-label="Client logos (placeholder)"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
        >
          {CLIENT_LOGOS.map((logo, i) => (
            <div
              key={i}
              role="listitem"
              aria-label={`${logo.label} — placeholder logo`}
              className="group flex items-center justify-center h-24 rounded-2xl border border-border bg-white hover:border-brand-300 hover:shadow-lg hover:shadow-brand-500/10 transition-all duration-300 cursor-default"
            >
              {/* Circle placeholder icon */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full border-2 border-brand-200 bg-brand-50 flex items-center justify-center group-hover:border-brand-400 group-hover:bg-brand-100 transition-all duration-300">
                  <span className="text-brand-600 font-extrabold text-sm">{logo.label.slice(0,2).toUpperCase()}</span>
                </div>
                <span className="text-xs font-bold text-text-muted/70 group-hover:text-text-base transition-colors">
                  {logo.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-8 text-xs text-text-muted/40">
          ↑ Placeholder logos — replace with real partner assets before launch.
        </p>
      </Container>
    </section>
  );
}
