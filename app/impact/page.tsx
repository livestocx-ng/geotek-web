import { createPageMetadata, shareImages } from "@/lib/seo";
import { CasesHero } from "@/components/impact/CasesHero";
import { CasesList } from "@/components/impact/CasesList";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Cases",
  description:
    "Proof from Nigerian pilots, school WASH, documentary coverage, and public recognition: how Geotek Monitor performs where water access is climate-stressed.",
  path: "/impact",
  image: shareImages.impact,
});

const findItems = [
  {
    title: "Pilots",
    body: "Monitored communities and measured reliability gains.",
  },
  {
    title: "Media",
    body: "Field stories that make the full water chain visible.",
  },
  {
    title: "Schools",
    body: "Education WASH points on the same Monitor network.",
  },
  {
    title: "Recognition",
    body: "Awards and government endorsement.",
  },
] as const;

export default function CaseStudiesPage() {
  return (
    <SiteFrame>
      <CasesHero />

      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <Reveal>
            <SectionHeading
              title="What you’ll find"
              lede="Evidence from deployments and partners, not a news feed."
            />
          </Reveal>
          <ul className="mt-8 sm:mt-12">
            {findItems.map((item, index) => (
              <RevealItem
                key={item.title}
                index={index}
                y={16}
                className={
                  index === findItems.length - 1
                    ? "py-6 first:pt-0"
                    : "border-b border-border py-6 first:pt-0"
                }
              >
                <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{item.body}</p>
              </RevealItem>
            ))}
          </ul>
        </Container>
      </section>

      <CasesList />

      <MidCta />
    </SiteFrame>
  );
}
