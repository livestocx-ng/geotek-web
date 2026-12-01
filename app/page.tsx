import { Hero } from "@/components/home/Hero";
import {
  AgentsSection,
  AudienceSplit,
  Capabilities,
  MonitorPreview,
  ProofStrip,
  Testimonials,
} from "@/components/home/sections";
import { StatsBand } from "@/components/home/StatsBand";
import { ClosingCta } from "@/components/ui/ClosingCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AudienceSplit />
      <ProofStrip />
      <AgentsSection />
      <Capabilities />
      <StatsBand />
      <MonitorPreview />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
