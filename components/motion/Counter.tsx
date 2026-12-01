"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useMotionAllowed } from "./useMotionAllowed";

type Props = { value: number; suffix?: string };

/**
 * Counts up to `value` the first time it scrolls into view.
 * Renders the final figure on the server, so it is correct without motion.
 */
export function Counter({ value, suffix = "" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const allowed = useMotionAllowed();
  const count = useMotionValue(value);
  const shown = useTransform(count, (latest) => `${Math.round(latest)}${suffix}`);

  useEffect(() => {
    if (!allowed || !inView) return;
    count.set(0);
    const controls = animate(count, value, { duration: 1.6, ease: [0.16, 0.8, 0.3, 1] });
    return () => controls.stop();
  }, [allowed, inView, count, value]);

  return (
    <span ref={ref}>
      <motion.span aria-hidden="true">{shown}</motion.span>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
    </span>
  );
}
