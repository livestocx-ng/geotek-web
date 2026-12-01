"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useInView } from "framer-motion";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { MediaSlot } from "@/content/media";
import { labels } from "@/content/site";

type Props = {
  slot: MediaSlot;
  /** CSS aspect-ratio for the frame, for example "4 / 3". */
  ratio?: string;
  sizes?: string;
  className?: string;
};

/**
 * Renders one slot from content/media.ts.
 * Loops play muted, only while on screen, and stay on their poster under reduced motion.
 */
export function Media({ slot, ratio = "4 / 3", sizes = "(min-width: 62em) 50vw, 100vw", className }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(frame, { amount: 0.25 });
  const allowed = useMotionAllowed();

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (allowed && inView) {
      element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [allowed, inView]);

  return (
    <div
      ref={frame}
      className={className ? `media ${className}` : "media"}
      style={{ aspectRatio: ratio }}
    >
      {slot.kind === "video" ? (
        <video
          ref={video}
          src={slot.src}
          poster={slot.poster}
          width={slot.width}
          height={slot.height}
          muted
          loop
          playsInline
          preload="none"
          aria-label={slot.alt}
        />
      ) : (
        <Image src={slot.src} alt={slot.alt} width={slot.width} height={slot.height} sizes={sizes} />
      )}
      {slot.placeholder && <span className="tag media__tag">{labels.placeholder}</span>}
    </div>
  );
}
