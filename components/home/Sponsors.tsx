"use client";

import { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { home } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

type SponsorItem = (typeof home.sponsors.items)[number];

const logoLayouts: Record<
  SponsorItem["src"],
  {
    fit?: "contain" | "cover";
    frameClassName?: string;
    imgClassName: string;
    framed?: boolean;
  }
> = {
  "/sponsors/776_foundation.png": {
    framed: true,
    fit: "cover",
    frameClassName: "h-10 w-40 rounded-lg bg-black ring-1 ring-black/10 sm:h-11 sm:w-44",
    imgClassName: "size-full scale-[1.28] object-center",
  },
  "/sponsors/grand_challenge_canada.jpg": {
    imgClassName: "h-10 w-auto mix-blend-multiply sm:h-11",
  },
  "/sponsors/swarovski.png": {
    imgClassName: "h-11 w-auto brightness-0 contrast-150 opacity-95 sm:h-14",
  },
  "/sponsors/water_council.svg": {
    imgClassName: "h-11 w-auto sm:h-14",
  },
  "/sponsors/waislitz_foundation.png": {
    framed: true,
    fit: "contain",
    frameClassName: "h-10 w-[10.5rem] rounded-lg bg-[#1a1a1a] ring-1 ring-black/10 sm:h-11 sm:w-[11.5rem]",
    imgClassName: "size-full",
  },
  "/sponsors/xylem.svg": {
    imgClassName: "h-7 w-auto brightness-0 opacity-90 sm:h-8",
  },
  "/sponsors/young_climate_prize.png": {
    framed: true,
    fit: "cover",
    frameClassName: "h-12 w-[4.75rem] rounded-lg ring-1 ring-black/10 sm:h-[3.25rem] sm:w-[5.25rem]",
    imgClassName: "size-full scale-[1.22] object-[48%_52%]",
  },
};

const MARQUEE_GROUPS = [0, 1, 2, 3] as const;

function rotateItems(list: readonly SponsorItem[], offset: number): SponsorItem[] {
  if (list.length === 0) return [];
  const start = ((offset % list.length) + list.length) % list.length;
  return [...list.slice(start), ...list.slice(0, start)];
}

function MarqueeRow({
  items,
  groups,
  reverse = false,
  gapClassName,
}: {
  items: readonly SponsorItem[];
  groups: readonly number[];
  reverse?: boolean;
  gapClassName: string;
}) {
  return (
    <div
      className={cn(
        reverse ? "sponsors-marquee-track-reverse" : "sponsors-marquee-track",
        "flex w-max items-center motion-reduce:w-full",
      )}
    >
      {groups.map((groupIndex) => {
        const isDuplicate = groupIndex > 0;
        return (
          <div
            key={groupIndex}
            aria-hidden={isDuplicate || undefined}
            className={cn(
              "flex shrink-0 items-center",
              gapClassName,
              isDuplicate
                ? "motion-reduce:hidden"
                : "motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-10 motion-reduce:gap-y-6 motion-reduce:px-6",
            )}
          >
            {items.map((item) => (
              <SponsorLogo key={`${groupIndex}-${item.src}`} item={item} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

function shuffleSponsors(list: readonly SponsorItem[]): SponsorItem[] {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function SponsorLogo({ item }: { item: SponsorItem }) {
  const layout = logoLayouts[item.src];

  if (item.src === "/sponsors/grand_challenge_canada.jpg") {
    return (
      <div className="flex shrink-0 items-center gap-2.5 opacity-90 transition-opacity duration-200 hover:opacity-100 sm:gap-3">
        <Image
          src="/sponsors/grand_challenge_canada_mark.png"
          alt=""
          fit="contain"
          w="auto"
          className={layout.imgClassName}
        />
        <div className="flex flex-col whitespace-nowrap">
          <span className="text-xs font-semibold leading-[1.2] tracking-[-0.01em] text-neutral-900 sm:text-[13px]">
            Grand Challenges Canada<sup className="ml-0.5 text-[9px] font-medium">™</sup>
          </span>
          <span className="text-[11px] font-medium leading-[1.2] tracking-[-0.01em] text-neutral-600 sm:text-xs">
            Grands Défis Canada<sup className="ml-0.5 text-[8px] font-medium">MC</sup>
          </span>
        </div>
      </div>
    );
  }

  if (layout?.framed) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden opacity-90 transition-opacity duration-200 hover:opacity-100",
          layout.frameClassName,
        )}
      >
        <Image
          src={item.src}
          alt={item.name}
          fit={layout.fit ?? "cover"}
          w="100%"
          h="100%"
          className={layout.imgClassName}
        />
      </div>
    );
  }

  return (
    <div className="flex shrink-0 items-center justify-center opacity-85 transition-opacity duration-200 hover:opacity-100">
      <Image
        src={item.src}
        alt={item.name}
        fit="contain"
        w="auto"
        className={layout?.imgClassName ?? "h-10 w-auto sm:h-12"}
      />
    </div>
  );
}

export function Sponsors() {
  const [items, setItems] = useState<readonly SponsorItem[]>(home.sponsors.items);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => {
      setItems(shuffleSponsors(home.sponsors.items));
    });
    return () => cancelAnimationFrame(frameId);
  }, []);

  const mobileRows = [
    rotateItems(items, 0),
    rotateItems(items, 2),
    rotateItems(items, 4),
  ] as const;

  return (
    <section
      aria-label="Sponsors and partners"
      className="relative overflow-hidden border-b border-border bg-white py-8 sm:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-32"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-32"
      />

      {/* <Container>
        <p className="text-center text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {home.sponsors.eyebrow}
        </p>
      </Container> */}

      <div className="sponsors-marquee relative overflow-hidden">

        {/* Mobile: 3 lines with all items — 1st and 3rd move left, middle moves right */}
        <div className="flex flex-col gap-5 sm:hidden">
          {mobileRows.map((rowItems, rowIndex) => (
            <div
              key={rowIndex}
              className={rowIndex > 0 ? "motion-reduce:hidden" : undefined}
            >
              <MarqueeRow
                items={rowItems}
                groups={MARQUEE_GROUPS}
                reverse={rowIndex === 1}
                gapClassName="gap-10 pr-10"
              />
            </div>
          ))}
        </div>

        {/* Desktop: single horizontal infinite carousel */}
        <div className="hidden sm:block">
          <MarqueeRow
            items={items}
            groups={MARQUEE_GROUPS}
            gapClassName="gap-16 pr-16"
          />
        </div>
      </div>
    </section>
  );
}
