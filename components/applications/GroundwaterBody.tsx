"use client";

import { Image } from "@mantine/core";
import { motion, useReducedMotion } from "motion/react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

const exploreSteps = [
  {
    number: "01",
    title: "Resistivity engine",
    body: "A rule-based expert system reads your VES/ERT field table and returns geoelectric layers, figures, yield class, recommended drill stations, and drill depth for basement terrain. Those numbers are authoritative, they are not overwritten by a language model.",
  },
  {
    number: "02",
    title: "Climate context",
    body: "At the survey point, NASA POWER and CHIRPS over a trailing 12-month window describe recharge and seasonal access. This is point-scale context for that location, not a full catchment model.",
  },
  {
    number: "03",
    title: "Written report",
    body: "A report agent drafts the executive summary and survey narratives for the PDF. Climate statistics run first; if an agent fails, template fallbacks keep the deliverable shipping.",
  },
] as const;

const deliverables = [
  {
    title: "Geoelectric layers and figures",
    body: "Interpreted layering from the measured VES/ERT table, clear enough for crews and partners to review before the rig arrives.",
  },
  {
    title: "Yield class and drill guidance",
    body: "Yield class, recommended drill stations, and drill depth from the resistivity engine, not from generative text.",
  },
  {
    title: "Climate context at the point",
    body: "Trailing 12-month recharge and seasonal access signals from NASA POWER and CHIRPS at the survey coordinates.",
  },
  {
    title: "Executive survey report",
    body: "A written PDF narrative that explains layers, climate context, and recommendations for agencies and committees.",
  },
] as const;

export function GroundwaterBody() {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="relative isolate flex min-h-[320px] items-center overflow-hidden bg-[oklch(22%_0.04_55)] py-14 sm:min-h-[400px] sm:py-20 lg:py-24">
        <div className="absolute inset-0 overflow-hidden" aria-hidden>
          <Image
            src="/media/applications/groundwater/drought-kaduna.jpg"
            alt=""
            fit="cover"
            w="100%"
            h="100%"
            className="absolute inset-0 size-full opacity-75"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, color-mix(in oklab, oklch(18% 0.04 45) 88%, transparent) 0%, color-mix(in oklab, oklch(24% 0.05 50) 62%, transparent) 52%, color-mix(in oklab, oklch(32% 0.07 55) 40%, transparent) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
          style={{
            background:
              "linear-gradient(0deg, color-mix(in oklab, oklch(42% 0.09 55) 22%, transparent), transparent)",
          }}
          aria-hidden
        />
        <Container className="relative">
          <Reveal y={24}>
            <h2 className="max-w-3xl text-balance text-2xl font-bold text-white sm:text-4xl">
              Why groundwater intelligence?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:mt-5 sm:text-lg">
              Communities depend on groundwater that is poorly mapped and increasingly
              stressed by drought and heat. Without timely hydro-climatic data, drilling
              fails and scarce reserves are put at risk.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              Thirty to forty percent of community water infrastructures fail within a few
              years from poor siting, missing hydro-climatic data, and no predictive
              maintenance. That is a data and resilience gap, not only an engineering one.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="How survey intelligence works"
              lede="Survey intelligence that starts with the ground, then adds climate and a clear report, turning a field VES/ERT table into layers, yield class, and drill guidance your team can share."
            />
          </Reveal>
          <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
            <ol>
              {exploreSteps.map((step, index) => {
                const isLast = index === exploreSteps.length - 1;
                return (
                  <li
                    key={step.number}
                    className={isLast ? "relative" : "relative pb-8 sm:pb-10"}
                  >
                    {!isLast ? (
                      <motion.span
                        aria-hidden
                        className="absolute bottom-2 left-6 top-12 origin-top border-l-2 border-border sm:left-8 sm:top-14"
                        initial={reduceMotion ? false : { scaleY: 0 }}
                        whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.7,
                          delay: 0.15 + index * 0.12,
                          ease,
                        }}
                      />
                    ) : null}
                    <RevealItem index={index} className="flex gap-4 sm:gap-6">
                      <span className="w-12 shrink-0 text-center font-display text-4xl font-bold leading-none text-step-number sm:w-16 sm:text-5xl">
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-lg font-semibold sm:text-2xl">{step.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground sm:text-base">{step.body}</p>
                      </div>
                    </RevealItem>
                  </li>
                );
              })}
            </ol>

            <Reveal delay={0.2} y={36} scale={0.98}>
              <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[4/3] w-full bg-secondary">
                  <Image
                    src="/media/applications/groundwater/survey-intelligence.jpg"
                    alt="Diagram of survey intelligence: VES/ERT table to interpreted layers to climate context and written report"
                    fit="contain"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full"
                  />
                </div>
                <figcaption className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
                  Pipeline illustration. Layer depths, yield class, and drill
                  recommendations come from the resistivity engine; climate and report
                  agents explain those results. They do not overwrite them.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20 lg:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              title="What you get from a survey"
              lede="Layers, climate context, and a written report, described clearly so agencies and crews can act on the same package."
            />
          </Reveal>
          <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-2 lg:gap-16">
            <ul>
              {deliverables.map((item, index) => (
                <RevealItem
                  key={item.title}
                  index={index}
                  className={
                    index === deliverables.length - 1
                      ? "py-6 first:pt-0"
                      : "border-b border-border py-6 first:pt-0"
                  }
                >
                  <h3 className="text-lg font-semibold sm:text-xl">{item.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{item.body}</p>
                </RevealItem>
              ))}
            </ul>

            <Reveal delay={0.15} y={36} scale={0.98}>
              <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
                <div className="relative aspect-[4/3] w-full bg-secondary">
                  <Image
                    src="/media/applications/groundwater/survey-deliverables-ert-3d.png"
                    alt="Illustrative 3D ERT resistivity volume with intersecting slices colored by log10 resistivity in ohm-metres"
                    fit="contain"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full"
                  />
                </div>
                <figcaption className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
                  Illustrative 3D ERT resistivity volume. Layer values and drill guidance in a
                  Geotek survey come from the resistivity engine applied to your field
                  table, not from this example figure.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              title="Authoritative survey numbers, assisted narrative"
              lede="Geotek combines a deterministic resistivity engine with optional AI writing. The engine interprets your VES/ERT table for basement settings; climate and report agents explain and communicate those results, they do not replace them."
            />
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Resistivity outputs are rule-based interpretations of measured data, not
              full geophysical inversion. After the Python survey tool returns results,
              the monitoring service attaches deterministic climate stats, then drafts
              the PDF narrative with template fallbacks if an agent fails. Insights feed
              Geotek Monitor after commissioning so every new point informs the next
              decision.
            </p>
          </Reveal>

          <Reveal delay={0.15} y={36}>
            <figure className="group overflow-hidden rounded-xl border border-border shadow-[var(--shadow-soft)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/media/applications/groundwater/borehole.jpeg"
                  alt="Field crew observing a truck-mounted borehole drilling rig in dry terrain"
                  fit="cover"
                  w="100%"
                  h="100%"
                  className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
              </div>
              <figcaption className="border-t border-border bg-card px-5 py-4 text-sm text-muted-foreground">
                From interpreted layers and drill stations to the rig-survey intelligence
                that crews and committees can trust.
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
