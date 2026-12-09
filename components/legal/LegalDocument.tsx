import { Container } from "@/components/ui/Container";

export function LegalDocument({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[oklch(97.8%_0.012_220)] pt-28 pb-12 sm:pt-36 sm:pb-16">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 85% 12%, color-mix(in oklab, oklch(82% 0.06 230) 48%, transparent), transparent 70%), radial-gradient(ellipse 45% 40% at 8% 88%, color-mix(in oklab, oklch(86% 0.04 215) 38%, transparent), transparent 65%), linear-gradient(180deg, oklch(98.6% 0.005 229) 0%, oklch(96.2% 0.016 222) 100%)",
          }}
          aria-hidden
        />
        <div
          className="cases-hero-grid pointer-events-none absolute inset-0 opacity-[0.2]"
          aria-hidden
        />

        <Container className="relative z-10 max-w-3xl">
          {/* <p className="text-sm font-semibold uppercase tracking-[0.16em] text-text-interaction">
            Legal
          </p> */}
          <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.035em] text-foreground">
            {title}
          </h1>
          <p className="mt-5 text-sm font-medium text-muted-foreground">
            Last updated on {updated}
          </p>
        </Container>
      </section>

      <article className="bg-background py-12 sm:py-16">
        <Container className="max-w-3xl">{children}</Container>
      </article>
    </>
  );
}
