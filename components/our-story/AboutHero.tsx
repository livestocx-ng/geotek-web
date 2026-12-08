import { about } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function AboutHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[oklch(97.8%_0.012_220)] pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 80% 10%, color-mix(in oklab, oklch(82% 0.06 230) 45%, transparent), transparent 70%), radial-gradient(ellipse 50% 40% at 10% 90%, color-mix(in oklab, oklch(86% 0.04 215) 40%, transparent), transparent 65%), linear-gradient(180deg, oklch(98.6% 0.005 229) 0%, oklch(96.2% 0.016 222) 100%)",
        }}
        aria-hidden
      />
      <div
        className="cases-hero-grid pointer-events-none absolute inset-0 opacity-[0.22]"
        aria-hidden
      />

      <Container className="relative z-10">
        {/* <p className="gw-fade gw-fade-delay-1 text-sm font-semibold uppercase tracking-[0.16em] text-text-interaction">
          {about.eyebrow}
        </p> */}
        <h1 className="gw-fade gw-fade-delay-2 mt-4 max-w-4xl font-display text-[clamp(2.75rem,9vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.035em] text-foreground">
          Water intelligence built where scarcity is lived.
        </h1>
        <p className="gw-fade gw-fade-delay-3 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg">
          {about.lede}
        </p>
      </Container>
    </section>
  );
}
