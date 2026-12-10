import { products } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { GroundwaterBody } from "@/components/applications/GroundwaterBody";
import { GroundwaterHero } from "@/components/applications/GroundwaterHero";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Groundwater exploration",
  description:
    "Survey intelligence that turns VES/ERT field tables into layers, yield class, and drill guidance, plus climate context and a written report.",
  path: "/applications/groundwater-exploration",
  image: shareImages.groundwater,
});

const related = products.filter((p) =>
  ["aquifer-intelligence"].includes(p.slug),
);

export default function GroundwaterExplorationPage() {
  return (
    <SiteFrame onHero>
      <GroundwaterHero />

      <GroundwaterBody />

      <section className="bg-background py-20">
        <Container className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <Reveal className="max-w-xl shrink-0 lg:max-w-md xl:max-w-xl">
            <h2 className="text-3xl font-bold sm:text-4xl">Relevant monitoring systems</h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Survey outputs feed Geotek Monitor after commissioning so layers, yield
              class, and drill guidance stay connected to the infrastructure you build next.
            </p>
          </Reveal>
          <div className="min-w-0 w-full lg:max-w-xl xl:max-w-2xl">
            {related.map((product, index) => (
              <ProductCard key={product.slug} product={product} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
