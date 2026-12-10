import { home } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Shared mid-page CTA matching JM “Find the right monitoring setup”. */
export function MidCta() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container>
        <Reveal y={36}>
          <div className="setup-cta-gradient rounded-3xl px-5 py-12 text-center text-text-invert sm:px-12 sm:py-16">
            <h2 className="mx-auto max-w-3xl font-display text-2xl font-semibold sm:text-3xl md:text-4xl">
              {home.setupCta.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-text-invert/90 sm:mt-5 sm:text-lg">
              {home.setupCta.body}
            </p>
            <ButtonLink href={home.setupCta.cta.href} variant="hero" arrow className="mt-8">
              {home.setupCta.cta.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
