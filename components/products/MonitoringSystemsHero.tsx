"use client";

import { useEffect, useRef } from "react";
import { Image } from "@mantine/core";
import { Container } from "@/components/ui/Container";

/** Flip to `false` to restore the monitoring systems hero video. */
const useImage = true;

const IMAGE = {
  src: "/media/applications/community.jpg",
  alt: "Geotek team and community members collecting water at a borehole pump",
} as const;

const VIDEO = "/media/products/monitoring-systems-hero.mp4";
const POSTER = "/media/products/monitoring-systems-hero-poster.jpg";

export function MonitoringSystemsHero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (useImage) return;

    const video = videoRef.current;
    if (!video) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (media.matches) {
        video.pause();
        return;
      }
      video.play().catch(() => undefined);
    };

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <section className="relative isolate flex h-[100svh] min-h-[100svh] items-end overflow-hidden bg-[#071d29]">
      <div className="absolute inset-0" aria-hidden>
        {useImage ? (
          <Image
            src={IMAGE.src}
            alt=""
            fit="cover"
            w="100%"
            h="100%"
            className="hero-image-drift-alt absolute inset-0 size-full"
          />
        ) : (
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={POSTER}
          >
            <source src={VIDEO} type="video/mp4" />
          </video>
        )}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg, color-mix(in oklab, #071d29 42%, transparent) 0%, color-mix(in oklab, #0a2a38 24%, transparent) 42%, color-mix(in oklab, oklch(42% 0.08 210) 8%, transparent) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background:
            "linear-gradient(0deg, color-mix(in oklab, #071d29 55%, transparent), transparent)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 w-full pb-12 pt-28 sm:pb-20 sm:pt-32">
        <h1 className="gw-fade gw-fade-delay-2 mt-3 max-w-3xl text-balance font-display text-3xl font-bold leading-[1.05] tracking-tight text-white sm:mt-4 sm:text-5xl md:text-6xl">
          Monitoring systems
        </h1>
        <p className="gw-fade gw-fade-delay-3 mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:mt-5 sm:text-lg">
          From survey intelligence to live telemetry, predictive alerts, and
          community reports: one Geotek Monitor chain for climate-resilient water
          access.
        </p>
      </Container>

      <span className="sr-only">
        {useImage
          ? IMAGE.alt
          : "Close-up of an electronic sensor board used in water infrastructure monitoring"}
      </span>
    </section>
  );
}
