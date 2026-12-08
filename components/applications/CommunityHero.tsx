import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";

const HERO = {
  src: "/media/applications/community/water-point-nigeria.jpg",
  alt: "Child drinking from a hand-pump borehole spout in rural Nigeria",
} as const;

const SIGNALS = [
  "Community reports",
  "Technician tasks",
  "Committee oversight",
  "Agency dashboards",
] as const;

export function CommunityHero() {
  return (
    <section className="relative isolate flex h-[100svh] min-h-[100svh] items-end overflow-hidden bg-[#1a120c]">
      <div className="absolute inset-0" aria-hidden>
        <Image
          src={HERO.src}
          alt=""
          fit="cover"
          w="100%"
          h="100%"
          className="community-hero-ken absolute inset-0 size-full origin-center"
        />
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(155deg, color-mix(in oklab, #1a120c 78%, transparent) 0%, color-mix(in oklab, #2a1c12 48%, transparent) 44%, color-mix(in oklab, oklch(38% 0.06 55) 18%, transparent) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "linear-gradient(0deg, color-mix(in oklab, #1a120c 86%, transparent), transparent)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 w-full pb-12 pt-28 sm:pb-20 sm:pt-32">
        <h1 className="gw-fade gw-fade-delay-2 mt-3 max-w-3xl text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:mt-4 sm:text-5xl md:text-6xl">
          Community and governance
        </h1>
        <p className="gw-fade gw-fade-delay-3 mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
          Put communities, technicians and water agencies in the same
          loop, with reports, alerts and dashboards for equitable, local ownership.
        </p>

        <ul className="gw-fade gw-fade-delay-4 mt-6 flex flex-wrap gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-5">
          {SIGNALS.map((signal) => (
            <li
              key={signal}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55 sm:text-xs"
            >
              {signal}
            </li>
          ))}
        </ul>
      </Container>

      <span className="sr-only">{HERO.alt}</span>
    </section>
  );
}
