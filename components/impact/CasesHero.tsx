"use client";

import { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { cases } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

const KINDS = ["Pilots", "Media", "Schools", "Recognition"] as const;

const FRAMES = cases.map((item) => ({
  src: item.image.src,
  alt: item.image.alt,
  kind: item.kind,
}));

export function CasesHero() {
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
      setActive((current) => (current + 1) % FRAMES.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [reduceMotion]);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-x-clip bg-[oklch(97.8%_0.012_220)] lg:h-[100vh] lg:min-h-[100vh] lg:overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 12% 18%, color-mix(in oklab, oklch(86% 0.05 215) 55%, transparent), transparent 70%), radial-gradient(ellipse 55% 45% at 88% 72%, color-mix(in oklab, oklch(82% 0.06 230) 40%, transparent), transparent 65%), linear-gradient(180deg, oklch(98.6% 0.005 229) 0%, oklch(96.4% 0.018 222) 100%)",
        }}
        aria-hidden
      />
      <div
        className="cases-hero-grid pointer-events-none absolute inset-0 opacity-[0.28]"
        aria-hidden
      />

      <Container className="relative z-10 flex flex-1 flex-col justify-end pt-24 pb-10 sm:pt-28 sm:pb-12 lg:pt-32 lg:pb-16">
        <div className="grid flex-1 items-end gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.4fr)] lg:gap-12">
          <div className="max-w-md pb-1 lg:pb-6">
            <p className="gw-fade gw-fade-delay-1 text-sm font-semibold uppercase tracking-[0.16em] text-text-interaction">
              Field proof
            </p>
            <h1 className="gw-fade gw-fade-delay-2 mt-3 font-display text-[clamp(2.75rem,12vw,6rem)] font-bold leading-[0.92] tracking-[-0.04em] text-foreground sm:mt-4">
              Cases
            </h1>
            <p className="gw-fade gw-fade-delay-3 mt-4 max-w-md text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Proof from Nigerian pilots, school WASH, documentary coverage, and
              public recognition.
            </p>

            <ul className="gw-fade gw-fade-delay-4 mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/55 sm:mt-10 sm:text-xs">
              {KINDS.map((kind, index) => (
                <li key={kind} className="flex items-center gap-3">
                  {index > 0 ? (
                    <span className="h-px w-4 bg-border" aria-hidden />
                  ) : null}
                  <span
                    className={cn(
                      "transition-colors duration-500",
                      FRAMES[active]?.kind === kind
                        ? "text-text-interaction"
                        : undefined,
                    )}
                  >
                    {kind}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="gw-fade gw-fade-delay-3 relative flex w-full flex-col justify-end">
            <div className="relative h-[38svh] w-full sm:h-[48svh] lg:h-[68vh]">
              {FRAMES.map((frame, index) => {
                const offset = (index - active + FRAMES.length) % FRAMES.length;
                const isFront = offset === 0;

                return (
                  <div
                    key={frame.src}
                    className={cn(
                      "absolute inset-[2%] overflow-hidden transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-[3%]",
                      isFront
                        ? "z-30 opacity-100"
                        : offset === 1
                          ? "z-20 opacity-85"
                          : offset === 2
                            ? "z-10 opacity-65"
                            : "z-0 opacity-35",
                    )}
                    style={{
                      transform: isFront
                        ? "translate3d(0, 0, 0) rotate(0deg)"
                        : offset === 1
                          ? "translate3d(5%, -3%, 0) rotate(2deg)"
                          : offset === 2
                            ? "translate3d(-4%, 4%, 0) rotate(-1.75deg)"
                            : "translate3d(2%, 7%, 0) rotate(1.25deg) scale(0.97)",
                    }}
                    aria-hidden={!isFront}
                  >
                    <Image
                      src={frame.src}
                      alt={isFront ? frame.alt : ""}
                      fit="cover"
                      w="100%"
                      h="100%"
                      className={cn(
                        "absolute inset-0 size-full",
                        isFront && !reduceMotion
                          ? "cases-hero-breathe"
                          : undefined,
                      )}
                    />
                  </div>
                );
              })}
            </div>

            <div
              className="mt-4 flex items-center justify-center gap-2 lg:justify-start"
              aria-hidden
            >
              {FRAMES.map((frame, index) => (
                <button
                  key={frame.src}
                  type="button"
                  aria-label={`Show ${frame.kind} case`}
                  onClick={() => setActive(index)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    index === active
                      ? "w-8 bg-text-interaction"
                      : "w-1.5 bg-foreground/20 hover:bg-foreground/40",
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>

      <span className="sr-only" aria-live="polite">
        {FRAMES[active].alt}
      </span>
    </section>
  );
}
