import { dashboardUrl, monitorPage, products } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { Applications } from "@/components/home/Applications";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Geotek Monitor",
  description: monitorPage.intro,
  path: "/monitor",
});

export default function MonitorPage() {
  return (
    <SiteFrame>
      <PageHero
        title={monitorPage.title}
        lede={monitorPage.lede}
      />

      <section className="bg-background pb-14 sm:pb-20">
        <Container className="max-w-3xl">
          <Reveal>
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {monitorPage.intro}
            </p>
            <ButtonLink href={dashboardUrl} external arrow className="mt-8">
              Log in to Monitor
            </ButtonLink>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-4xl">
              One platform for the full water chain
            </h2>
            <p className="mt-4 max-w-3xl text-muted-foreground">
              Geotek Monitor connects groundwater intelligence, infrastructure telemetry
              and community reports so agencies and crews share one operational picture.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2 sm:gap-3">
              {products.map((product) => (
                <li
                  key={product.slug}
                  className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold sm:px-4"
                >
                  {product.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-4xl">
              Monitor and understand your data
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
            {monitorPage.features.map((feature, index) => (
              <RevealItem
                key={feature.title}
                index={index}
                className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6"
              >
                <h3 className="font-display text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 text-muted-foreground">{feature.body}</p>
              </RevealItem>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-4xl">Stay informed and act</h2>
            <p className="mt-4 max-w-3xl text-muted-foreground">
              Monitor helps you respond when conditions change. Set quality thresholds,
              receive alerts when measurements move outside expected ranges, and export
              data for further analysis or reporting.
            </p>
          </Reveal>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {monitorPage.actions.map((action, index) => (
              <RevealItem
                key={action}
                index={index}
                className="rounded-2xl border border-border bg-card px-4 py-5 text-sm font-semibold"
              >
                {action}
              </RevealItem>
            ))}
          </ul>
        </Container>
      </section>

      <Applications />
      <MidCta />
    </SiteFrame>
  );
}
