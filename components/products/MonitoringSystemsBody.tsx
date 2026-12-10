import Link from "next/link";
import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const layers = [
  {
    title: "Explore",
    products: "Aquifer Intelligence",
    body: "Turn a VES/ERT field table into layers, yield class, and drill guidance, with climate context and a written report.",
    src: "/media/applications/groundwater/survey-intelligence.jpg",
    alt: "Diagram of survey intelligence from field table to layers and report",
    href: "/applications/groundwater-exploration",
    linkLabel: "Groundwater exploration",
  },
  {
    title: "Instrument and prevent",
    products: "Sensor Kits · Predictive Maintenance",
    body: "Stream flow, pressure, pump current, and quality proxies, then forecast faults before communities lose access.",
    src: "/media/applications/flow-sensor.jpeg",
    alt: "Flow sensor breakout board wired to a monitoring controller",
    href: "/applications/infrastructure-monitoring",
    linkLabel: "Infrastructure monitoring",
  },
  {
    title: "Own and govern",
    products: "Geotek Water App",
    body: "Residents report outages and quality concerns; local technicians receive guided tasks agencies can see.",
    src: "/media/applications/community/community_2.jpg",
    alt: "Community members engaging around a local water point",
    href: "/applications/community-governance",
    linkLabel: "Community and governance",
  },
] as const;

const chooser = [
  {
    need: "VES/ERT survey intelligence",
    product: "Aquifer Intelligence",
    href: "/products/aquifer-intelligence",
  },
  {
    need: "Live flow, pressure, and pump current",
    product: "Sensor Kits",
    href: "/products/sensor-kits",
  },
  {
    need: "Alerts before failure",
    product: "Predictive Maintenance",
    href: "/products/predictive-maintenance",
  },
  {
    need: "Community reports and technician tasks",
    product: "Geotek Water App",
    href: "/products/community-app",
  },
  {
    need: "Design, drill, rehab, and instrumented commissioning",
    product: "Field Water Systems",
    href: "/products/field-water-systems",
  },
] as const;

export function MonitoringSystemsBody() {
  return (
    <>
      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="Why a full chain"
              lede="Community water points stay invisible when exploration, telemetry, and local reports live in separate tools. Thirty to forty percent of infrastructures fail within a few years from poor siting and lack of monitoring. That is a data and resilience gap, not only an engineering one."
            />
            <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Geotek monitoring systems are layers of one Geotek Monitor workflow:
              site intelligence, live infrastructure signals, predictive alerts, and
              community ownership, so crews and agencies act before water access
              collapses.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="How Geotek Monitor fits together"
              lede="Three layers, from aquifer to tap, so every product feeds the same decision loop."
            />
          </Reveal>
          <ul className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 md:grid-cols-3 md:gap-8">
            {layers.map((layer, index) => (
              <RevealItem key={layer.title} index={index} className="group">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-[var(--shadow-soft)]">
                  <Image
                    src={layer.src}
                    alt={layer.alt}
                    fit="cover"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-text-interaction">
                  {layer.products}
                </p>
                <h3 className="mt-2 text-xl font-semibold sm:text-2xl">{layer.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{layer.body}</p>
                <Link
                  href={layer.href}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-text-interaction"
                >
                  {layer.linkLabel}
                  <span
                    aria-hidden
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
              </RevealItem>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-12 max-w-3xl text-base leading-relaxed text-muted-foreground">
              Field Water Systems commissions boreholes, kiosks, and school WASH
              assets already streaming into Monitor. That consultancy keeps
              exploration, construction, and monitoring in one chain.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="How to choose"
              lede="Match the need you have today to the system that opens that layer of Monitor."
            />
          </Reveal>
          <ul className="mt-10 sm:mt-14">
            {chooser.map((row, index) => (
              <RevealItem
                key={row.href}
                index={index}
                y={16}
                className={
                  index === chooser.length - 1
                    ? "py-6 first:pt-0"
                    : "border-b border-border py-6 first:pt-0"
                }
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <p className="text-base text-muted-foreground sm:max-w-xl">
                    {row.need}
                  </p>
                  <Link
                    href={row.href}
                    className="group shrink-0 text-base font-semibold text-foreground hover:text-text-interaction"
                  >
                    {row.product}
                    <span
                      aria-hidden
                      className="ml-2 inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </RevealItem>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
