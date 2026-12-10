"use client";

import { motion, useReducedMotion } from "motion/react";
import { home } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const ease = [0.22, 1, 0.36, 1] as const;

export function Steps() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-secondary py-14 sm:py-20 lg:py-24">
      <Container>
        <Reveal>
          <SectionHeading title={home.steps.title} />
        </Reveal>
        <div className="mt-10 grid items-center gap-10 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_45%] lg:items-center lg:gap-12">
          <ol>
            {home.steps.items.map((step, index) => {
              const isLast = index === home.steps.items.length - 1;
              return (
                <li
                  key={step.number}
                  className={isLast ? "relative" : "relative pb-8 sm:pb-10"}
                >
                  {!isLast ? (
                    <motion.span
                      aria-hidden
                      className="absolute bottom-2 left-6 top-12 origin-top border-l-2 border-border sm:left-8 sm:top-14"
                      initial={reduceMotion ? false : { scaleY: 0 }}
                      whileInView={reduceMotion ? undefined : { scaleY: 1 }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.7,
                        delay: 0.15 + index * 0.12,
                        ease,
                      }}
                    />
                  ) : null}
                  <RevealItem index={index} className="flex gap-4 sm:gap-6">
                    <span className="w-12 shrink-0 text-center font-display text-4xl font-bold leading-none text-step-number sm:w-16 sm:text-5xl">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-lg font-semibold sm:text-2xl">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground sm:text-base">{step.body}</p>
                    </div>
                  </RevealItem>
                </li>
              );
            })}
          </ol>

          <Reveal delay={0.2} y={36}>
            <MonitorPreview caption={home.steps.caption} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

const metrics = [
  { label: "pH", value: "6.9", tone: "text-emerald-600" },
  { label: "Turbidity", value: "0.5", tone: "text-emerald-600" },
  { label: "Chlorine", value: "0.7", tone: "text-amber-500" },
] as const;

const facts = [
  { label: "Pump type", value: "Motorized" },
  { label: "Health risk", value: "Low", pill: true },
  { label: "Contamination", value: "0.15" },
  { label: "Water scarcity", value: "No", pill: true },
  { label: "People served", value: "31,500" },
] as const;

function MonitorPreview({ caption }: { caption: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-1.5 border-b border-border bg-secondary px-3 py-2">
        <span className="size-2 rounded-full bg-[var(--brand-red)]" />
        <span className="size-2 rounded-full bg-[var(--brand-yellow)]" />
        <span className="size-2 rounded-full bg-[var(--brand-green)]" />
        <span className="ml-1.5 text-[11px] text-muted-foreground">Monitor · Plateau</span>
      </div>

      <div className="px-3.5 py-3.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold tracking-tight">Borehole · Plateau State</p>
          <span className="monitor-status-pulse shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold tracking-[0.08em] text-emerald-700">
            OPTIMAL
          </span>
        </div>

        <dl className="mt-3 grid grid-cols-3 gap-1">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              className="text-center"
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, delay: 0.2 + index * 0.08, ease }}
            >
              <dt className="text-[11px] text-muted-foreground">{metric.label}</dt>
              <dd
                className={`monitor-metric-live mt-0.5 font-display text-lg font-semibold tabular-nums ${metric.tone}`}
                style={{ animationDelay: `${index * 0.4}s` }}
              >
                {metric.value}
              </dd>
            </motion.div>
          ))}
        </dl>

        <dl className="mt-3 grid gap-x-3 gap-y-1.5">
          {facts.map((fact, index) => (
            <motion.div
              key={fact.label}
              className="flex items-center justify-between gap-3 text-xs"
              initial={reduceMotion ? false : { opacity: 0, x: 8 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.4, delay: 0.35 + index * 0.06, ease }}
            >
              <dt className="text-muted-foreground">{fact.label}</dt>
              <dd className="font-semibold tabular-nums text-foreground">
                {"pill" in fact && fact.pill ? (
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    {fact.value}
                  </span>
                ) : (
                  fact.value
                )}
              </dd>
            </motion.div>
          ))}
        </dl>

        <div className="mt-3 rounded-xl bg-[color-mix(in_oklab,var(--brand-interaction)_8%,white)] px-3 py-2.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <PinIcon />
            Location & infrastructure
          </p>
          <dl className="mt-2 grid gap-2 text-xs">
            <div>
              <dt className="text-muted-foreground">Coordinates</dt>
              <dd className="mt-0.5 font-medium tabular-nums text-foreground">9.652746, 9.032604</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Infrastructure</dt>
              <dd className="mt-0.5 font-medium text-foreground">Borehole</dd>
            </div>
          </dl>
        </div>

        <div className="mt-3 grid gap-1.5">
          <PreviewAction icon={<TrendIcon />}>Show flow rate analysis</PreviewAction>
          <PreviewAction icon={<DropIcon />}>Show water quality analysis</PreviewAction>
        </div>
      </div>

      <p className="border-t border-border px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
        {caption}
      </p>
    </div>
  );
}

function PreviewAction({ icon, children }: { icon: React.ReactNode; children: string }) {
  return (
    <div className="flex items-center justify-center gap-1.5 rounded-lg bg-button-fill px-3 py-2 text-xs font-semibold text-primary-foreground">
      {icon}
      {children}
    </div>
  );
}

function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TrendIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      <path
        d="M4 16.5 9.2 11l3.1 3.1L20 7"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 7H20v5.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DropIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden className="shrink-0">
      <path
        d="M12 3.5S6.5 9.2 6.5 13.6a5.5 5.5 0 0 0 11 0C17.5 9.2 12 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}
