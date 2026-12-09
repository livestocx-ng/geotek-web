"use client";

import { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

const SLIDES = [
  {
    src: "/media/applications/groundwater/hero_1.jpg",
    alt: "Geologists in the field conducting a VES/ERT survey(In picture Joshua Ichor)",
  },
  // {
  //   src: "/media/applications/groundwater/borehole-2.jpg",
  //   alt: "Borehole drilling rig staged on arid ground with casing pipe stack",
  // }
  // {
  //   src: "/media/applications/groundwater/borehole-3.jpg",
  //   alt: "ADMT groundwater detector showing subsurface resistivity imaging",
  // },
] as const;

const INTERVAL_MS = 5000;

export function GroundwaterHero() {
  const [active, setActive] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative isolate flex h-[100svh] min-h-[100svh] items-center overflow-hidden bg-[oklch(19.956%_0.039315_228.96)]">
      <div className="absolute inset-0" aria-hidden>
        {SLIDES.map((slide, index) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt=""
            fit="cover"
            w="100%"
            h="100%"
            className={cn(
              "absolute inset-0 size-full transition-opacity duration-[1400ms] ease-in-out",
              index === active ? "hero-image-drift opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(250deg, color-mix(in oklab, oklch(16% 0.04 230) 82%, transparent) 0%, color-mix(in oklab, oklch(18% 0.05 230) 48%, transparent) 42%, color-mix(in oklab, oklch(20% 0.05 220) 12%, transparent) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5"
        style={{
          background:
            "linear-gradient(0deg, color-mix(in oklab, oklch(16% 0.04 230) 72%, transparent), transparent)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 w-full pt-16">
        <div className="ml-auto w-full max-w-[45%] text-right">
          <h1 className="gw-fade gw-fade-delay-2 font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
            Groundwater exploration
          </h1>
          <p className="gw-fade gw-fade-delay-3 mt-4 text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
            Survey intelligence that turns a VES/ERT field table into layers,
            yield class, and drill guidance, then adds climate context and a
            written report under changing climate conditions.
          </p>
        </div>

        {/* <div className="gw-fade gw-fade-delay-4 mt-8 flex items-center gap-2 sm:mt-10" aria-hidden>
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                index === active
                  ? "w-8 bg-white"
                  : "w-1.5 bg-white/40 hover:bg-white/70",
              )}
            />
          ))}
        </div> */}
      </Container>

      <span className="sr-only" aria-live="polite">
        {SLIDES[active].alt}
      </span>
    </section>
  );
}
