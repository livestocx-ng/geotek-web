import { home } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

export function SetupCta() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <Container>
        <div
          className="rounded-3xl px-5 py-12 text-center text-text-invert sm:px-12 sm:py-16 md:py-20"
          style={{ backgroundImage: "var(--gradient-ocean)" }}
        >
          <h2 className="mx-auto max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
            {home.setupCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-text-invert/90 sm:mt-5 sm:text-lg">
            {home.setupCta.body}
          </p>
          <ButtonLink
            href={home.setupCta.cta.href}
            variant="hero"
            arrow
            className="mt-8"
          >
            {home.setupCta.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
