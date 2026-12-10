import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const signals = [
  {
    label: "Flow",
    meaning: "Volume through the point as conditions change.",
    icon: FlowIcon,
  },
  {
    label: "Pressure",
    meaning: "Line stress that hints at blockages or leaks.",
    icon: PressureIcon,
  },
  {
    label: "Pump current",
    meaning: "Motor load that reveals wear and overload.",
    icon: CurrentIcon,
  },
  {
    label: "Quality proxies",
    meaning: "Turbidity and related cues for contamination risk.",
    icon: QualityIcon,
  },
  {
    label: "Uptime",
    meaning: "Whether the water point is online for the community.",
    icon: UptimeIcon,
  },
] as const;

const assets = [
  {
    title: "Boreholes and outlets",
    caption: "Compact kits on community boreholes and standpipes.",
    src: "/media/applications/infrastructure/assets/borehole-outlet.jpg",
    alt: "Young girl fetching water on a hand-operated water pump",
  },
  {
    title: "Cloud and data links",
    caption: "NB-IoT and LoRa streams into dashboards and alerting.",
    src: "/media/applications/infrastructure/assets/remote-link.jpg",
    alt: "Fiber cables plugged into a data-center network switch",
  },
  {
    title: "Community systems",
    caption: "Kiosks, solar schemes, and school WASH points.",
    src: "/media/applications/infrastructure/assets/community-system.jpg",
    alt: "Children collecting water from a standpipe in a Nigerian city centre",
  },
] as const;

const stages = [
  {
    title: "Instrument",
    body: "Kits stream flow, pressure, pump current, and quality proxies.",
  },
  {
    title: "Detect",
    body: "Falling flow with rising motor current triggers a high-stress alert.",
  },
  {
    title: "Act",
    body: "Technicians get prioritized tasks before the community loses access.",
  },
] as const;

const outcomes = [
  {
    value: "30%+",
    label: "Downtime reduction in monitored pilots",
  },
  {
    value: "90 to 95%",
    label: "Uptime path versus typical 60 to 70% averages",
  },
  {
    value: "Early",
    label: "Contamination cues days to weeks ahead",
  },
] as const;

export function InfrastructureBody() {
  return (
    <>
      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="What we watch"
              lede="Thirty to forty percent of community water infrastructures fail within a few years due to poor siting and lack of monitoring. Real-time telemetry lets crews act before outages and contamination spread."
            />
          </Reveal>
          <ul className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:grid-cols-2 md:grid-cols-5 md:gap-x-0 md:gap-y-10">
            {signals.map((signal, index) => {
              const Icon = signal.icon;
              return (
                <RevealItem
                  key={signal.label}
                  index={index}
                  className={
                    index === 0
                      ? "md:pr-6"
                      : "md:border-l md:border-border md:px-6 last:md:pr-0"
                  }
                >
                  <span className="inline-flex text-text-interaction" aria-hidden>
                    <Icon />
                  </span>
                  <h3 className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-foreground">
                    {signal.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {signal.meaning}
                  </p>
                </RevealItem>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="Where kits go"
              lede="Deploy the same monitoring stack across boreholes, remote links, and community water systems."
            />
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 md:grid-cols-3 md:gap-6">
            {assets.map((asset, index) => (
              <RevealItem key={asset.title} index={index}>
                <figure className="group">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fit="cover"
                      w="100%"
                      h="100%"
                      className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <h3 className="text-lg font-semibold text-foreground">{asset.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {asset.caption}
                    </p>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-[#071d29] py-14 text-primary-foreground sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] lg:gap-16">
          <Reveal>
            <h2 className="text-balance text-2xl font-bold text-white sm:text-4xl">
              From telemetry to action
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              Predictive models read the live signals so a stressed pump becomes a
              maintenance task, not a dry water point.
            </p>

            <ol className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-stretch md:gap-0">
              {stages.map((stage, index) => (
                <RevealItem
                  key={stage.title}
                  index={index}
                  className={
                    index === 0
                      ? "md:pr-6"
                      : "relative md:border-l md:border-white/15 md:px-6 last:md:pr-0"
                  }
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky">
                    {stage.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{stage.body}</p>
                </RevealItem>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.15} y={36} scale={0.98}>
            <figure className="overflow-hidden rounded-xl border border-white/10 bg-white shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[5/2] w-full">
                <Image
                  src="/media/applications/infrastructure/flow-rate-analysis.jpg"
                  alt="Flow rate analysis chart for Plateau Borehole 146 from Geotek Monitor"
                  fit="contain"
                  w="100%"
                  h="100%"
                  className="absolute inset-0 size-full"
                />
              </div>
            </figure>
          </Reveal>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="What changes"
              lede="Pilot results show monitoring turns invisible assets into a network crews and agencies can keep online."
            />
          </Reveal>
          <ul className="mt-10 grid gap-8 border-t border-border pt-10 sm:mt-14 sm:gap-10 sm:pt-12 md:grid-cols-3 md:gap-8">
            {outcomes.map((outcome, index) => (
              <RevealItem key={outcome.label} index={index}>
                <p className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {outcome.value}
                </p>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {outcome.label}
                </p>
              </RevealItem>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}

function FlowIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M3 12h14" />
      <path d="m13 6 6 6-6 6" />
      <path d="M3 7c2 2 2 8 0 10" />
    </svg>
  );
}

function PressureIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 12 16 8" />
      <path d="M12 6v1" />
      <path d="M12 17v1" />
      <path d="M6 12h1" />
      <path d="M17 12h1" />
    </svg>
  );
}

function CurrentIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
    </svg>
  );
}

function QualityIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M12 3c4 5 6 8.2 6 11a6 6 0 1 1-12 0c0-2.8 2-6 6-11Z" />
      <path d="M10 14a2.5 2.5 0 0 0 4 0" />
    </svg>
  );
}

function UptimeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4l2.5 2.5" />
    </svg>
  );
}
