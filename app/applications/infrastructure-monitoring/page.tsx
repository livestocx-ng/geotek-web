import type { Metadata } from "next";
import { products } from "@/content/site";
import { InfrastructureBody } from "@/components/applications/InfrastructureBody";
import { InfrastructureHero } from "@/components/applications/InfrastructureHero";
import { ProductCardGrid } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata: Metadata = {
  title: "Infrastructure monitoring | Geotek",
  description:
    "Keep boreholes, water kiosks and community systems online with sensor telemetry and predictive maintenance.",
};

const related = products.filter((p) =>
  ["sensor-kits", "predictive-maintenance", "field-water-systems"].includes(p.slug),
);

export default function InfrastructureMonitoringPage() {
  return (
    <SiteFrame onHero>
      <InfrastructureHero />

      <InfrastructureBody />

      <section className="bg-secondary py-20">
        <Container>
          <h2 className="text-3xl font-bold sm:text-4xl">Systems that power this</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
            Instrument the point, forecast stress before failure, and commission assets
            already streaming into Geotek Monitor.
          </p>
          <ProductCardGrid items={related} />
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
