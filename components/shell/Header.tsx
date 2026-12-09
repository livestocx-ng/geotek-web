"use client";

import { GanttChart24Regular } from "@fluentui/react-icons";
import Link from "next/link";
import { useEffect, useState } from "react";
import { dashboardUrl, nav } from "@/content/site";
import { BrandLogo } from "@/components/shell/BrandLogo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

const BLUR_RANGE_PX = 160;
const MAX_BLUR_PX = 18;
const MAX_BG_PCT = 58;
const SOLID_AT = 0.55;
const loginNav = (
  nav as { login?: { label: string; href: string; external?: boolean } }
).login;

export function Header({ onHero = false }: { onHero?: boolean }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const next = Math.min(1, Math.max(0, window.scrollY / BLUR_RANGE_PX));
      setScrollProgress((prev) => (Math.abs(prev - next) < 0.01 ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const progress = open ? 1 : scrollProgress;
  const blurPx = progress * MAX_BLUR_PX;
  const bgPct = progress * MAX_BG_PCT;
  const solidEnough = open || scrollProgress >= SOLID_AT;
  const heroMode = onHero && !solidEnough;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        solidEnough ? "header-scrolled" : "header-glass",
        heroMode ? "header-transparent" : "",
      )}
      style={{
        background: `color-mix(in oklab, var(--brand-bg-primary) ${bgPct}%, transparent)`,
        backdropFilter: blurPx > 0.15 ? `blur(${blurPx}px)` : "none",
        WebkitBackdropFilter: blurPx > 0.15 ? `blur(${blurPx}px)` : "none",
        transition: "color 200ms ease",
      }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-4 py-3 sm:gap-3 sm:px-6 xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="header-on-hero flex min-w-0 shrink items-center justify-self-start">
          <BrandLogo invert={heroMode} className="max-h-8 w-auto max-w-[9.5rem] sm:max-h-9 sm:max-w-none" />
        </Link>

        <nav className="hidden items-center justify-center gap-1 justify-self-center xl:flex">
          {nav.primary.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenMenu(item.label)}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "header-on-hero inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition-colors",
                  heroMode
                    ? "text-white/90 hover:text-white"
                    : "text-foreground/80 hover:text-foreground",
                )}
              >
                {item.label}
                {"children" in item && item.children ? (
                  <ChevronDown />
                ) : null}
              </Link>
              {"children" in item && item.children && openMenu === item.label ? (
                <div className="absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2">
                  <div className="rounded-2xl border border-border bg-card p-2 shadow-[var(--shadow-elevated)]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block rounded-xl px-3 py-2.5 text-sm text-foreground hover:bg-secondary"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 justify-self-end sm:gap-3">
          {loginNav ? (
            <a
              href={loginNav.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "header-on-hero hidden text-sm sm:inline-flex",
                heroMode
                  ? "text-white/85 hover:text-white"
                  : "text-foreground/80 hover:text-foreground",
              )}
            >
              {loginNav.label}
            </a>
          ) : null}
          <ButtonLink
            href={dashboardUrl}
            external
            className="hidden border-transparent !text-white shadow-none hover:opacity-90 sm:inline-flex"
            style={{
              background: "linear-gradient(135deg, #0b4f6c, #1578a8)",
            }}
          >
            <GanttChart24Regular className="size-4 shrink-0" />
            Open Monitor
          </ButtonLink>
          {/* <button
            type="button"
            className={cn(
              "header-on-hero inline-flex items-center gap-1 rounded-full px-2 py-2 text-sm font-semibold",
              heroMode ? "text-white" : "text-foreground",
            )}
            aria-label="Language"
          >
            EN
            <ChevronDown />
          </button> */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className={cn(
              "header-on-hero inline-flex size-10 items-center justify-center rounded-full xl:hidden",
              heroMode ? "text-white" : "text-foreground",
            )}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <Hamburger open={open} />
          </button>
        </div>
      </div>

      {open ? (
        <div className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {nav.primary.map((item) => (
              <div key={item.label} className="border-b border-border/70 py-2">
                <Link
                  href={item.href}
                  className="block py-2 text-base font-semibold text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
                {"children" in item && item.children
                  ? item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block py-2 pl-3 text-sm text-muted-foreground"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))
                  : null}
              </div>
            ))}
            {loginNav ? (
              <a
                href={loginNav.href}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 text-sm font-semibold"
              >
                {loginNav.label}
              </a>
            ) : null}
            <ButtonLink
              href={dashboardUrl}
              external
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              <GanttChart24Regular className="size-4 shrink-0" />
              Open Monitor
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </header>
  );
}

function ChevronDown() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Hamburger({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      {open ? (
        <path
          d="M6 6l12 12M18 6 6 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ) : (
        <>
          <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
