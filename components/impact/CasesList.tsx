"use client";

import { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { cases } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function CasesList() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && cases.some((item) => item.slug === hash)) {
        setOpenSlug(hash);
        requestAnimationFrame(() => {
          document.getElementById(hash)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  const toggle = (slug: string) => {
    setOpenSlug((current) => {
      const next = current === slug ? null : slug;
      if (next) {
        window.history.replaceState(null, "", `#${next}`);
      } else {
        window.history.replaceState(null, "", window.location.pathname);
      }
      return next;
    });
  };

  return (
    <section className="bg-background py-14 sm:py-20 lg:py-24">
      <Container className="flex flex-col gap-12 sm:gap-16">
        {cases.map((item) => {
          const isOpen = openSlug === item.slug;
          const documentaryHref =
            "documentaryHref" in item ? item.documentaryHref : undefined;
          const gallery = "gallery" in item ? item.gallery : undefined;

          return (
            <Reveal key={item.slug} className="flex flex-col gap-0" y={32}>
              <article
                id={item.slug}
                className="group scroll-mt-24 grid items-center gap-6 sm:scroll-mt-28 sm:gap-8 lg:grid-cols-2 lg:gap-14"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-[var(--shadow-soft)]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fit="cover"
                    w="100%"
                    h="100%"
                    className="absolute inset-0 size-full transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-text-interaction">
                    {item.tag}
                    <span className="text-muted-foreground"> · {item.place}</span>
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                    <button
                      type="button"
                      className="text-left hover:text-text-interaction"
                      aria-expanded={isOpen}
                      aria-controls={`${item.slug}-details`}
                      onClick={() => toggle(item.slug)}
                    >
                      {item.title}
                    </button>
                  </h2>
                  <p className="mt-3 max-w-xl text-muted-foreground">
                    {item.summary}
                  </p>
                  <p className="mt-4 max-w-xl text-sm font-medium text-foreground">
                    Result: {item.result}
                  </p>

                  {!isOpen ? (
                    <button
                      type="button"
                      aria-expanded={false}
                      aria-controls={`${item.slug}-details`}
                      onClick={() => toggle(item.slug)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-text-interaction"
                    >
                      View case
                      <span aria-hidden>↓</span>
                    </button>
                  ) : null}
                </div>
              </article>

              <div
                id={`${item.slug}-details`}
                hidden={!isOpen}
                className={cn(
                  "mt-12 border-t border-border pt-8",
                  isOpen ? "block" : "hidden",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${item.slug}-details`}
                  onClick={() => toggle(item.slug)}
                  className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-text-interaction"
                >
                  Hide details
                  <span aria-hidden>↓</span>
                </button>

                <div className="grid gap-8 md:grid-cols-3 md:gap-10">
                  {[
                    { title: "Challenge", body: item.challenge },
                    { title: "Solution", body: item.solution },
                    { title: "Result", body: item.result },
                  ].map((block) => (
                    <div key={block.title}>
                      <h3 className="font-display text-lg font-semibold sm:text-xl">
                        {block.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        {block.body}
                      </p>
                    </div>
                  ))}
                </div>

                {gallery && gallery.length > 0 ? (
                  <div className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3">
                    {gallery.map((frame) => (
                      <div
                        key={frame.src}
                        className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
                      >
                        <Image
                          src={frame.src}
                          alt={frame.alt}
                          fit="cover"
                          w="100%"
                          h="100%"
                          className="absolute inset-0 size-full"
                        />
                      </div>
                    ))}
                  </div>
                ) : null}

                {documentaryHref ? (
                  <ButtonLink
                    href={documentaryHref}
                    external
                    arrow
                    className="mt-8"
                  >
                    Watch the documentary
                  </ButtonLink>
                ) : null}
              </div>
            </Reveal>
          );
        })}
      </Container>
    </section>
  );
}
