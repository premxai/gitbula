import { HeroSection } from "@/components/hero-section";
import { TrustRibbon } from "@/components/trust-ribbon";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { FinalCTA } from "@/components/final-cta";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustRibbon />
      <CapabilitiesSection />
      <FinalCTA />
    </>
  );
}
