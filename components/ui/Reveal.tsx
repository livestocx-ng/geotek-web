"use client";

import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from "motion/react";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  scale?: number;
  amount?: number;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  scale,
  amount = 0.2,
  ...props
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y, ...(scale != null ? { scale } : {}) }
      }
      whileInView={
        reduceMotion
          ? undefined
          : { opacity: 1, y: 0, ...(scale != null ? { scale: 1 } : {}) }
      }
      viewport={{ once: true, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

type RevealItemProps = HTMLMotionProps<"div"> & {
  index?: number;
  y?: number;
};

export function RevealItem({
  children,
  className,
  index = 0,
  y = 28,
  ...props
}: RevealItemProps) {
  return (
    <Reveal className={className} delay={index * 0.1} y={y} {...props}>
      {children}
    </Reveal>
  );
}

type RevealCardProps = HTMLMotionProps<"article"> & {
  index?: number;
};

export function RevealCard({
  children,
  className,
  index = 0,
  ...props
}: RevealCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={cn(className)}
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.1, ease }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
      {...props}
    >
      {children}
    </motion.article>
  );
}
