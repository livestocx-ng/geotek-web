import { home } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Steps() {
  return (
    <section className="bg-secondary py-14 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading title={home.steps.title} />
        <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
          <ol>
            {home.steps.items.map((step, index) => {
              const isLast = index === home.steps.items.length - 1;
              return (
                <li key={step.number} className={isLast ? "relative" : "relative pb-8 sm:pb-10"}>
                  {!isLast ? (
                    <span
                      aria-hidden
                      className="absolute bottom-2 left-6 top-12 border-l-2 border-border sm:left-8 sm:top-14"
                    />
                  ) : null}
                  <div className="flex gap-4 sm:gap-6">
                    <span className="w-12 shrink-0 text-center font-display text-4xl font-bold leading-none text-step-number sm:w-16 sm:text-5xl">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold sm:text-2xl">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground sm:text-base">{step.body}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
              <span className="size-2.5 rounded-full bg-[var(--brand-red)]" />
              <span className="size-2.5 rounded-full bg-[var(--brand-yellow)]" />
              <span className="size-2.5 rounded-full bg-[var(--brand-green)]" />
              <span className="ml-2 text-xs text-muted-foreground">Monitor · Fleet</span>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {["Interval 15 min", "GPS locked", "12 units online", "Alerts armed"].map(
                (label) => (
                  <div
                    key={label}
                    className="rounded-xl border border-border bg-secondary/70 p-4"
                  >
                    <div className="mb-3 h-2 w-16 rounded bg-border" />
                    <div className="h-8 rounded-lg bg-gradient-to-r from-sky/40 to-teal/50" />
                    <p className="mt-3 text-sm font-medium text-foreground">{label}</p>
                  </div>
                ),
              )}
            </div>
            <p className="border-t border-border px-5 py-4 text-sm text-muted-foreground">
              {home.steps.caption}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
