import { products } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { InfrastructureBody } from "@/components/applications/InfrastructureBody";
import { InfrastructureHero } from "@/components/applications/InfrastructureHero";
import { ProductCardGrid } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Infrastructure monitoring",
  description:
    "Keep boreholes, water kiosks and community systems online with sensor telemetry and predictive maintenance.",
  path: "/applications/infrastructure-monitoring",
  image: shareImages.infrastructure,
});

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
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Systems that power this</h2>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Instrument the point, forecast stress before failure, and commission assets
              already streaming into Geotek Monitor.
            </p>
          </Reveal>
          <ProductCardGrid items={related} />
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
