import { cn } from "@/lib/cn";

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
