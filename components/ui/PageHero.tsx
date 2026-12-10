import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function PageHero({
  title,
  lede,
  eyebrow,
  className,
}: {
  title: string;
  lede?: string;
  eyebrow?: string;
  className?: string;
}) {
  return (
    <section className={cn("bg-background pt-28 pb-10 sm:pt-36 sm:pb-16", className)}>
      <Container>
        <Reveal y={20}>
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-text-interaction">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-3 max-w-4xl text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {lede ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-5 sm:text-lg">
              {lede}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
