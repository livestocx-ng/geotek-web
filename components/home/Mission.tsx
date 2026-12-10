"use client";

import { useRef } from "react";
import { Image } from "@mantine/core";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { home } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function Mission() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[360px] items-center overflow-hidden bg-[oklch(22%_0.04_55)] py-14 sm:min-h-[460px] sm:py-20 lg:py-24"
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <motion.div
          className="absolute inset-x-0 -top-[12%] h-[124%] w-full will-change-transform"
          style={{ y: reduceMotion ? 0 : imageY }}
        >
          <Image
            src="/media/langtang-water-denied.jpg"
            alt=""
            fit="cover"
            w="100%"
            h="100%"
            className="absolute inset-0 size-full opacity-75"
          />
        </motion.div>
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
          <h2 className="max-w-3xl text-balance text-2xl font-semibold text-white sm:text-4xl">
            {home.mission.title}
          </h2>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <ButtonLink
              href={home.mission.cta.href}
              variant="hero"
              arrow
              className="border-transparent bg-white text-[oklch(19.956%_0.039315_228.96)] hover:bg-[oklch(94%_0.03_70)] hover:text-[oklch(19.956%_0.039315_228.96)]"
            >
              {home.mission.cta.label}
            </ButtonLink>
            <ButtonLink
              href={home.mission.secondary.href}
              variant="hero"
              external
              arrow
              className="border-white/70 bg-white/10 text-white hover:border-white hover:bg-white/20"
            >
              {home.mission.secondary.label}
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
