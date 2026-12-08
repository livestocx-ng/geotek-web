import Link from "next/link";
import type { Product } from "@/content/site";
import { cn } from "@/lib/cn";

export function ProductCard({
  product,
  className,
}: {
  product: Product;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-8",
        className,
      )}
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
        className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-semibold text-foreground hover:text-text-interaction"
      >
        View {product.name}
        <span aria-hidden>→</span>
      </Link>
    </article>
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
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
