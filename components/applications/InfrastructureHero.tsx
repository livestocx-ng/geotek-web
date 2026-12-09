"use client";

import { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

const SLIDES = [
  {
    src: "/media/applications/infrastructure/geotek-monitor.jpg",
    alt: "Geotek Monitor hardware installed on a borehole head.",
  }
  // {
  //   src: "/media/applications/infrastructure/motherboard-wires.jpg",
  //   alt: "Close-up of a circuit board with attached sensor wiring",
  // },
  // {
  //   src: "/media/applications/infrastructure/electronics-sensor.jpg",
  //   alt: "Close-up of electronic monitoring equipment and connectors",
  // },
] as const;

const SIGNALS = ["Flow", "Pressure", "Pump current", "Uptime"] as const;

const INTERVAL_MS = 5500;

export function InfrastructureHero() {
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
    <section className="relative isolate flex h-[100svh] min-h-[100svh] items-end overflow-hidden bg-[#071d29]">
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
              "absolute inset-0 size-full object-cover object-center transition-opacity duration-[1600ms] ease-in-out",
              index === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in oklab, #071d29 82%, transparent) 0%, color-mix(in oklab, #0a2a38 55%, transparent) 42%, color-mix(in oklab, oklch(42% 0.08 210) 22%, transparent) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "linear-gradient(0deg, color-mix(in oklab, #071d29 88%, transparent), transparent)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 w-full pb-12 pt-28 sm:pb-20 sm:pt-32">
        <h1 className="gw-fade gw-fade-delay-2 mt-3 max-w-3xl text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:mt-4 sm:text-5xl md:text-6xl">
          Infrastructure monitoring
        </h1>
        <p className="gw-fade gw-fade-delay-3 mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
          Keep boreholes, water kiosks and community systems online with sensor
          telemetry and predictive maintenance.
        </p>

        {/* <ul className="gw-fade gw-fade-delay-4 mt-6 flex flex-wrap gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-5">
          {SIGNALS.map((signal) => (
            <li
              key={signal}
              className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55 sm:text-xs"
            >
              {signal}
            </li>
          ))}
        </ul>

        <div className="gw-fade gw-fade-delay-5 mt-8 flex items-center gap-2 sm:mt-10">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.src}
              type="button"
              aria-label={`Show image ${index + 1}`}
              onClick={() => setActive(index)}
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                index === active
                  ? "w-8 bg-sky"
                  : "w-1.5 bg-white/35 hover:bg-white/65",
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
