import { documentaryUrl, products } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { MonitoringSystemsBody } from "@/components/products/MonitoringSystemsBody";
import { MonitoringSystemsHero } from "@/components/products/MonitoringSystemsHero";
import { ProductCardGrid } from "@/components/products/ProductCard";
import { MidCta } from "@/components/ui/MidCta";
import { Container } from "@/components/ui/Container";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Monitoring systems",
  description:
    "From survey intelligence to live telemetry, predictive alerts, and community reports: one Geotek Monitor chain for climate-resilient water access.",
  path: "/monitoring-systems",
  image: shareImages.monitoringSystems,
});

export default function MonitoringSystemsPage() {
  return (
    <SiteFrame onHero>
      <MonitoringSystemsHero />

      <MonitoringSystemsBody />

      <section className="bg-background py-14 sm:py-20">
        <Container>
          <h2 className="text-2xl font-bold sm:text-4xl">All monitoring systems</h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:mt-5">
            Subscription analytics and kits, plus field delivery consultancy.
          </p>
          <ProductCardGrid items={products} />
        </Container>
      </section>

      <section className="bg-secondary py-12 sm:py-16">
        <Container className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
            Since 2023, pilots backed by the 776 Foundation and Swarovski have
            delivered 30%+ downtime reduction on monitored sites, and a model ready
            to scale.
          </p>
          <a
            href={documentaryUrl}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 text-sm font-semibold text-foreground hover:text-text-interaction"
          >
            Watch the documentary
            <span aria-hidden className="ml-2">
              →
            </span>
          </a>
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
