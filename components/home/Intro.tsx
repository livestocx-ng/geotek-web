import { home } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_14rem] md:gap-16 lg:grid-cols-[minmax(0,48rem)_1fr] lg:gap-24">
        <Reveal className="space-y-5 text-left sm:space-y-6">
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
            {home.intro.lead}
          </p>
          <p className="font-display text-xl font-medium leading-snug text-foreground sm:text-3xl">
            {home.intro.body}
          </p>
        </Reveal>
        <Reveal delay={0.15} className="flex justify-center md:justify-end">
          <div
            aria-hidden
            className="relative grid size-40 shrink-0 place-items-center md:size-52"
          >
            <span className="absolute inset-0 rounded-full border border-text-interaction/10" />
            <span className="absolute inset-8 rounded-full border border-text-interaction/15" />
            <span className="absolute inset-16 rounded-full border border-text-interaction/20" />
            <span className="monitoring-ripple absolute inset-0 rounded-full border border-text-interaction/25" />
            <span className="monitoring-ripple monitoring-ripple-delayed absolute inset-0 rounded-full border border-text-interaction/25" />
            <span className="size-3 rounded-full bg-text-interaction" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
