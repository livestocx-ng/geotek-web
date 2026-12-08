import { home } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { HeroBackground } from "@/components/home/HeroBackground";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[oklch(19.956%_0.039315_228.96)]">
      <HeroBackground />

      <Container className="relative z-10 pt-24 pb-14 sm:pt-28 sm:pb-20">
        <h1 className="mt-4 max-w-4xl text-balance font-display text-[clamp(2.25rem,8vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-[oklch(98.5636%_0.005024_228.817)] sm:mt-6 sm:text-6xl md:text-7xl">
          {home.hero.headline}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[oklch(98.5636%_0.005024_228.817)]/90 sm:mt-6 sm:text-lg">
          {home.hero.subhead}
        </p>
        <div className="mt-7 sm:mt-8">
          <ButtonLink
            href={home.hero.cta.href}
            variant="hero"
            arrow
            className="border-transparent bg-white text-[oklch(19.956%_0.039315_228.96)] hover:bg-white/90 hover:text-[oklch(19.956%_0.039315_228.96)]"
          >
            {home.hero.cta.label}
          </ButtonLink>
        </div>

        <div className="mt-10 flex max-w-3xl flex-wrap gap-x-8 gap-y-4 border-t border-white/20 pt-5 text-[oklch(98.5636%_0.005024_228.817)] sm:mt-16 sm:gap-x-14 sm:gap-y-5 sm:pt-6">
          {home.hero.stats.map((stat) => (
            <div key={stat.label} className="min-w-0">
              <p className="font-display text-2xl font-bold sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.14em] opacity-75">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
