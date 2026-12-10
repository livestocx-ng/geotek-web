import { products } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { CommunityBody } from "@/components/applications/CommunityBody";
import { CommunityHero } from "@/components/applications/CommunityHero";
import { ProductCardGrid } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Community and governance",
  description:
    "Put communities, technicians and water agencies in the same loop, with reports, alerts and dashboards for equitable, local ownership.",
  path: "/applications/community-governance",
  image: shareImages.community,
});

const related = products.filter((p) =>
  ["community-app", "field-water-systems"].includes(p.slug),
);

export default function CommunityGovernancePage() {
  return (
    <SiteFrame onHero>
      <CommunityHero />

      <CommunityBody />

      <section className="bg-background py-20">
        <Container>
          <Reveal>
            <h2 className="text-3xl font-bold sm:text-4xl">Relevant monitoring systems</h2>
          </Reveal>
          <ProductCardGrid items={related} />
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
