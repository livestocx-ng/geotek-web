"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/content/site";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;

export function ProductCard({
  product,
  className,
  index = 0,
}: {
  product: Product;
  className?: string;
  index?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className={cn(
        "flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-8",
        className,
      )}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease }}
      whileHover={reduceMotion ? undefined : { y: -6 }}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
          <Link
            href={product.href}
            className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {product.name}
          </Link>
        </h3>
        <span className="w-fit shrink-0 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
          {product.badge}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium text-text-interaction">
        {product.category}
      </p>
      <p className="mt-4 line-clamp-3 text-base leading-relaxed text-muted-foreground">
        {product.summary}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {product.parameters.map((parameter) => (
          <li
            key={parameter}
            className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs text-foreground"
          >
            {parameter}
          </li>
        ))}
      </ul>
      <Link
        href={product.href}
        className="group mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-foreground hover:text-text-interaction"
      >
        View {product.name}
        <span
          aria-hidden
          className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      </Link>
    </motion.article>
  );
}

export function ProductCardGrid({
  items,
  className,
}: {
  items: Product[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mt-8 grid gap-5 sm:mt-12 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3",
        className,
      )}
    >
      {items.map((product, index) => (
        <ProductCard key={product.slug} product={product} index={index} />
      ))}
    </div>
  );
}
