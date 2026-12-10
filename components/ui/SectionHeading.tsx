"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  title,
  lede,
  invert,
  className,
}: {
  title: string;
  lede?: string;
  invert?: boolean;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn(className)}>
      <h2
        className={cn(
          "text-balance text-2xl font-bold sm:text-3xl md:text-4xl",
          invert ? "text-text-invert" : "text-foreground",
        )}
      >
        {title}
      </h2>
      <motion.span
        aria-hidden
        className={cn(
          "mt-4 block h-0.5 origin-left rounded-full",
          invert ? "bg-white/45" : "bg-text-interaction/70",
        )}
        initial={reduceMotion ? false : { scaleX: 0, opacity: 0 }}
        whileInView={reduceMotion ? undefined : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.7, delay: 0.12, ease }}
        style={{ width: "3rem" }}
      />
      {lede ? (
        <p
          className={cn(
            "mt-5 max-w-3xl leading-relaxed",
            invert ? "text-text-invert/85" : "text-muted-foreground",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  );
}
