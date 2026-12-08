import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "fill" | "hero" | "ghost" | "outline";

const variants: Record<Variant, string> = {
  fill: "bg-button-fill text-primary-foreground shadow hover:bg-button-fill/90 min-h-10 px-6 py-2.5",
  hero: "border border-hero-button-border bg-hero-button-background text-text-invert backdrop-blur hover:bg-hero-button-hover min-h-11 px-8 py-3",
  ghost:
    "border border-hero-button-border bg-hero-button-background text-text-invert backdrop-blur hover:bg-hero-button-hover min-h-10 px-6 py-2.5",
  outline:
    "border border-border bg-transparent text-foreground hover:bg-secondary min-h-10 px-6 py-2.5",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  style?: React.CSSProperties;
  external?: boolean;
  arrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "fill",
  className,
  style,
  external,
  arrow,
}: Props) {
  const classes = cn(
    "inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center rounded-full text-sm font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    variants[variant],
    className,
  );

  const content = (
    <>
      {children}
      {arrow ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={style}>
      {content}
    </Link>
  );
}
