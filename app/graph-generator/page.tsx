import { dashboardUrl, graphGeneratorPage } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Dashboards",
  description: graphGeneratorPage.lede,
  path: "/graph-generator",
});

export default function GraphGeneratorPage() {
  return (
    <SiteFrame>
      <PageHero title={graphGeneratorPage.title} lede={graphGeneratorPage.lede} />
      <section className="bg-background pb-14 sm:pb-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {graphGeneratorPage.body}
            </p>
          </Reveal>
          <Reveal delay={0.1} y={28} scale={0.98}>
            <div className="mt-8 overflow-hidden rounded-3xl border border-border bg-card p-4 shadow-[var(--shadow-soft)] sm:mt-10 sm:p-6">
              <div className="h-40 rounded-2xl bg-gradient-to-br from-secondary via-sky/20 to-teal/30 sm:h-56" />
              <p className="mt-4 text-sm text-muted-foreground">
                Resilience dashboard preview: live coverage, uptime and risk views for
                agencies and partners.
              </p>
            </div>
            <ButtonLink href={dashboardUrl} external className="mt-8" arrow>
              Open the live dashboard
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
      <MidCta />
    </SiteFrame>
  );
}
