"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "framer-motion";
import { useMotionAllowed } from "./useMotionAllowed";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

/**
 * Fades content up as it scrolls into view.
 * Server HTML is fully visible, and anything already on screen at load stays put,
 * so the page reads without JavaScript, under reduced motion, and without a flash.
 */
export function Reveal({ children, delay = 0, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const element = ref.current;
    if (!element || !allowed) return;
    if (element.getBoundingClientRect().top < window.innerHeight * 0.94) return;

    animate(element, { opacity: 0, y: 28 }, { duration: 0 });
    const stop = inView(
      element,
      () => {
        animate(
          element,
          { opacity: 1, y: 0 },
          { duration: 0.7, delay, ease: [0.21, 0.6, 0.25, 1] },
        );
      },
      { margin: "0px 0px -8% 0px" },
    );

    return () => {
      stop();
      element.style.opacity = "";
      element.style.transform = "";
    };
  }, [allowed, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
