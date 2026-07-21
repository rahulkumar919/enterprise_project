import Hero         from "@/components/sections/Hero";
import TrustBar     from "@/components/sections/TrustBar";
import Stats        from "@/components/sections/Stats";
import Clients      from "@/components/sections/Clients";
import AccredianEdge from "@/components/sections/AccredianEdge";
import CAT          from "@/components/sections/CAT";
import ValueProps   from "@/components/sections/ValueProps";
import HowItWorks   from "@/components/sections/HowItWorks";
import FAQs         from "@/components/sections/FAQs";
import Testimonials from "@/components/sections/Testimonials";
import CTABanner    from "@/components/sections/CTABanner";
import LeadForm     from "@/components/sections/LeadForm";

// Section order mirrors the reference site: enterprise.accredian.com
// Home → Stats → Clients → Accredian Edge → CAT → How It Works → FAQs → Testimonials
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Stats />
      <Clients />
      <AccredianEdge />
      <CAT />
      <ValueProps />
      <HowItWorks />
      <FAQs />
      <Testimonials />
      <LeadForm />
      <CTABanner />
    </>
  );
}
