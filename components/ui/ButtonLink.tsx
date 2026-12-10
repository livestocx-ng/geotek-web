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
  onClick?: () => void;
};

export function ButtonLink({
  href,
  children,
  variant = "fill",
  className,
  style,
  external,
  arrow,
  onClick,
}: Props) {
  const classes = cn(
    "group inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center rounded-full text-sm font-semibold cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
    variants[variant],
    className,
  );

  const content = (
    <>
      {children}
      {arrow ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          aria-hidden
        >
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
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
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} style={style} onClick={onClick}>
      {content}
    </Link>
  );
}
