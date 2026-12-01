"use client";

import { useEffect } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useMotionAllowed } from "./useMotionAllowed";

type Props = { text: string; start?: boolean; speed?: number };

/**
 * Types `text` out one character at a time once `start` is true.
 * Screen readers get the whole sentence at once. Reduced motion shows it in full.
 */
export function Typed({ text, start = true, speed = 55 }: Props) {
  const allowed = useMotionAllowed();
  const count = useMotionValue(text.length);
  const visible = useTransform(count, (latest) => text.slice(0, Math.round(latest)));
  const caret = useTransform(count, (latest) => (Math.round(latest) < text.length ? 1 : 0));

  useEffect(() => {
    if (!allowed || !start) return;
    count.set(0);
    const controls = animate(count, text.length, {
      duration: text.length / speed,
      ease: "linear",
      delay: 0.25,
    });
    return () => {
      controls.stop();
      count.set(text.length);
    };
  }, [allowed, start, count, text, speed]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        <motion.span>{visible}</motion.span>
        <motion.span className="caret" style={{ opacity: caret }} />
      </span>
    </>
  );
}
