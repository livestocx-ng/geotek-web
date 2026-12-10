import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const roles = [
  {
    index: "01",
    title: "Community reports",
    body: "Capture outages, wait times, and water-quality concerns from the people who use the water point every day.",
    src: "/media/applications/community/community-reports.jpg",
    alt: "Women carrying yellow water buckets on their heads along a rural dirt road",
  },
  {
    index: "02",
    title: "Technician tasks",
    body: "Route guided maintenance to local women and youth technicians so repairs happen before access is lost.",
    src: "/media/applications/community/technician-tasks.jpg",
    alt: "Handpump mechanic performing preventive maintenance on a rural water point",
  },
  {
    index: "03",
    title: "Committee oversight",
    body: "Water committees co-decide siting, oversee installs, and interpret dashboards so ownership stays local.",
    src: "/media/applications/community/committee-oversight.jpg",
    alt: "Community engagement meeting in Kaduna, Nigeria",
  },
  {
    index: "04",
    title: "Agency dashboards",
    body: "State water agencies and partners see live coverage alongside field reports through formal MoUs.",
    src: "/media/applications/community/agency-dashboards.jpg",
    alt: "Geotek Monitor dashboard showing live site map, AI insights, and borehole detail for Bauchi State",
  },
] as const;

export function CommunityBody() {
  return (
    <>
      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="Why community integration?"
              lede="Donor-driven systems collapse when external support ends. Local committees, women and youth technicians, and formal MoUs with state agencies keep Geotek Monitor owned where water is used."
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-background">
        <Container>
          {roles.map((role, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <Reveal
                key={role.index}
                delay={0.05}
                className={cn(
                  "grid items-center gap-8 py-10 sm:gap-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-20",
                  index > 0 && "border-t border-border",
                )}
              >
                <figure
                  className={cn(
                    "group relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-secondary",
                    !imageFirst && "lg:order-last",
                  )}
                >
                  <Image
                    src={role.src}
                    alt={role.alt}
                    fit="cover"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </figure>

                <div className={cn(!imageFirst && "lg:order-first")}>
                  <p className="font-display text-3xl font-bold leading-none text-muted-foreground/45 sm:text-4xl">
                    {role.index}
                  </p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground sm:mt-5 sm:text-3xl">
                    {role.title}
                  </h3>
                  <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-4 sm:text-lg">
                    {role.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </Container>
      </section>

      <section className="relative isolate flex min-h-[320px] items-end overflow-hidden bg-[#1a120c] py-14 sm:min-h-[420px] sm:py-20 lg:py-24">
        <div className="absolute inset-0" aria-hidden>
          <Image
            src="/media/applications/community/ownership-close.jpg"
            alt=""
            fit="cover"
            w="100%"
            h="100%"
            className="absolute inset-0 size-full"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(155deg, color-mix(in oklab, #1a120c 82%, transparent) 0%, color-mix(in oklab, #2a1c12 52%, transparent) 48%, color-mix(in oklab, oklch(38% 0.06 55) 22%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background:
              "linear-gradient(0deg, color-mix(in oklab, #1a120c 88%, transparent), transparent)",
          }}
          aria-hidden
        />
        <Container className="relative z-10">
          <Reveal y={24}>
            <h2 className="max-w-3xl text-balance font-display text-2xl font-bold text-white sm:text-4xl">
              Owned where water is used
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
              Committees, technicians, and formal MoUs keep monitoring accountable to
              the communities that depend on every water point.
            </p>
            <span className="sr-only">
              Children gathering at a rural water well in Nigeria
            </span>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
