import { Image } from "@mantine/core";
import { about } from "@/content/site";
import { createPageMetadata, shareImages } from "@/lib/seo";
import { AboutHero } from "@/components/our-story/AboutHero";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { cn } from "@/lib/cn";

export const metadata = createPageMetadata({
  title: "About",
  description: about.lede,
  path: "/our-story",
  image: shareImages.about,
});

export default function AboutPage() {
  return (
    <SiteFrame>
      <AboutHero />

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <SectionHeading title="Who we are" />
          <div className="space-y-5">
            {about.story.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            title="Mission, values, vision"
            lede="The foundation from geotekwater.com, expanded for the work Geotek Monitor does in the field today."
          />
          <ul className="mt-10 grid gap-10 border-t border-border pt-10 sm:mt-14 md:grid-cols-3 md:gap-8">
            {about.pillars.map((pillar) => (
              <li key={pillar.title}>
                <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-[#071d29] py-14 text-primary-foreground sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 85% 20%, color-mix(in oklab, oklch(42% 0.08 210) 35%, transparent), transparent 70%)",
          }}
          aria-hidden
        />
        <Container className="relative z-10 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <h2 className="text-balance font-display text-2xl font-bold text-white sm:text-4xl">
              {about.why.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {about.why.body}
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-6 sm:gap-8">
            {about.stats.map((stat) => (
              <li key={stat.label}>
                <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-white/55">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            title="Meet our founders"
            lede="Leadership spanning geoscience, field delivery, and the technology that powers Geotek Monitor."
          />
          <div className="mt-12 space-y-16 sm:mt-16 lg:space-y-24">
            {about.founders.map((founder, index) => {
              const imageFirst = index % 2 === 0;
              return (
                <article
                  key={founder.name}
                  className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
                >
                  <figure
                    className={cn(
                      "relative aspect-[4/5] w-full max-w-md overflow-hidden bg-secondary sm:max-w-none",
                      !imageFirst && "lg:order-last",
                    )}
                  >
                    <Image
                      src={founder.image.src}
                      alt={founder.image.alt}
                      fit="cover"
                      w="100%"
                      h="100%"
                      className="absolute inset-0 size-full"
                    />
                  </figure>
                  <div className={cn(!imageFirst && "lg:order-first")}>
                    <p className="text-sm font-semibold uppercase tracking-[0.14em] text-text-interaction">
                      {founder.role}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                      {founder.name}
                    </h3>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                      {founder.bio}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <SectionHeading
            title="Team"
            lede="Hydrogeology, data science, and operations behind every deployment."
          />
          <ul className="mt-10 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {about.team.map((member) => (
              <li key={member.name} className="border-t border-border pt-5">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-text-interaction">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section> */}

      {/* <section className="bg-background py-14 sm:py-20">
        <Container>
          <SectionHeading title="Partners & recognition" />
          <ul className="mt-8 flex flex-wrap gap-2 sm:gap-3">
            {about.partners.map((partner) => (
              <li
                key={partner}
                className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold sm:px-4"
              >
                {partner}
              </li>
            ))}
          </ul>
          <ButtonLink href="/contact-us" className="mt-10" arrow>
            Get in touch
          </ButtonLink>
        </Container>
      </section> */}

      <MidCta />
    </SiteFrame>
  );
}
