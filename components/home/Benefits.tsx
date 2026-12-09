"use client";

import { useState } from "react";
import { Image } from "@mantine/core";
import { home } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/cn";

const icons = [
  <RadioIcon key="radio" />,
  <CloudIcon key="cloud" />,
  <ShieldIcon key="shield" />,
  <SlidersIcon key="sliders" />,
];

const images = [
  // "/media/applications/groundwater-exploration.jpg",
  "/media/applications/image_rig_3.jpg",
  "/media/applications/infrastructure-monitoring.jpg",
  "/media/applications/community-governance.jpg",
  "/media/applications/benefit-configurable.jpg",
];

export function Benefits() {
  const [active, setActive] = useState(0);

  return (
    <section className="bg-secondary py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading title={home.benefits.title} />
        <div className="benefit-panels mt-10 grid gap-4 md:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:items-stretch">
          {home.benefits.items.map((item, index) => {
            const expanded = active === index;
            return (
              <button
                key={item.title}
                type="button"
                aria-expanded={expanded}
                onClick={() => setActive(index)}
                className={cn(
                  "group grid min-h-[18rem] w-full min-w-0 grid-rows-2 overflow-hidden rounded-2xl border border-border bg-card p-0 text-left text-foreground shadow-none transition-shadow hover:shadow-[var(--shadow-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:min-h-[22rem] lg:h-[24rem] lg:min-h-0",
                  expanded && "ring-1 ring-border",
                )}
              >
                <span className="relative min-h-0 overflow-hidden">
                  <Image
                    src={images[index] ?? images[0]}
                    alt=""
                    fit="cover"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-sky to-teal text-text-invert shadow-[var(--shadow-soft)]">
                    {icons[index]}
                  </span>
                </span>

                <span className="flex min-h-0 flex-col justify-end gap-2 p-4 sm:gap-3 sm:p-6">
                  <span className="block font-display text-lg font-semibold leading-snug sm:text-xl">
                    {item.title}
                  </span>
                  <span className="line-clamp-4 block text-sm font-normal leading-relaxed text-muted-foreground sm:line-clamp-3">
                    {item.body}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function RadioIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
      <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
      <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
      <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 21v-7" />
      <path d="M4 10V3" />
      <path d="M12 21v-9" />
      <path d="M12 8V3" />
      <path d="M20 21v-5" />
      <path d="M20 12V3" />
      <path d="M2 14h4" />
      <path d="M10 8h4" />
      <path d="M18 16h4" />
    </svg>
  );
}
