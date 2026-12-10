import Link from "next/link";
import { Image } from "@mantine/core";
import { applications, home } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealCard } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const images = [
  // "/media/applications/groundwater-exploration.jpg",
  "/media/applications/image_rig_2.jpg",
  // "/media/applications/infrastructure-monitoring.jpg",
  "/media/applications/image_monitor.jpeg",
  // "/media/applications/community-governance.jpg",
  // "/media/applications/image_children.jpg",
  "/media/applications/image_community.jpg",
];

export function Applications() {
  return (
    <section id="applications" className="scroll-mt-20 bg-background py-14 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={home.applications.title} lede={home.applications.lede} />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {applications.map((app, index) => (
            <RevealCard
              key={app.slug}
              index={index}
              className="group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-3xl border border-border bg-primary text-text-invert sm:min-h-[400px] md:min-h-[440px]"
            >
              <Image
                src={images[index] ?? images[0]}
                alt={app.title}
                fit="cover"
                className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                w="100%"
                h="100%"
              />
              <div
                className="absolute inset-0"
                style={{ background: "var(--gradient-application)" }}
              />
              <div className="relative flex h-full min-h-[320px] flex-col items-start p-5 sm:min-h-[400px] sm:p-8 md:min-h-[440px]">
                <h3 className="max-w-full text-balance text-xl font-semibold sm:text-2xl">
                  <Link
                    href={`/applications/${app.slug}`}
                    className="rounded-sm after:absolute after:inset-0 after:z-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    {app.title}
                  </Link>
                </h3>
                <ButtonLink
                  href={`/applications/${app.slug}`}
                  variant="ghost"
                  arrow
                  className="relative z-20 mt-auto self-end"
                >
                  See solutions
                </ButtonLink>
              </div>
            </RevealCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
