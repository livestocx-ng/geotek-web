"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import type { SceneTarget } from "@/components/scenes/HeroScene";
import { HeroSceneSlot } from "@/components/scenes/SceneSlots";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { actions, home } from "@/content/site";

const { hero } = home;
const CYCLE_MS = 5600;

export function Hero() {
  const section = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState<SceneTarget | null>(null);
  const [index, setIndex] = useState(0);
  const [cycling, setCycling] = useState(true);
  const allowed = useMotionAllowed();
  const decision = hero.decisions[index];

  // Tell the scene where the card sits, so the signal lines end on it.
  useEffect(() => {
    const sectionElement = section.current;
    const cardElement = card.current;
    if (!sectionElement || !cardElement) return;

    const measure = () => {
      const frame = sectionElement.getBoundingClientRect();
      const box = cardElement.getBoundingClientRect();
      if (!frame.width || !frame.height) return;
      setTarget({
        x: ((box.left + box.width / 2 - frame.left) / frame.width) * 2 - 1,
        y: -(((box.bottom - frame.top) / frame.height) * 2 - 1),
      });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(sectionElement);
    observer.observe(cardElement);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!allowed || !cycling) return;
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % hero.decisions.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(timer);
  }, [allowed, cycling]);

  return (
    <section ref={section} className="hero band--ink">
      <HeroSceneSlot active={index} target={target} />
      <div className="hero__shade" aria-hidden="true" />

      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1>
            {hero.headline.map((line) => (
              <span key={line} className="hero__line">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="lede">{hero.lede}</p>
          <div className="actions">
            <ButtonLink href={actions.demo.href} size="lg">
              {actions.demo.label}
            </ButtonLink>
            <ButtonLink href={actions.monitor.href} size="lg" variant="ghost">
              {actions.monitor.label}
            </ButtonLink>
          </div>
        </div>

        <div className="hero__card">
          <div ref={card} className="decision">
            <div className="decision__top">
              <span className="tag tag--ink">{hero.cardLabel}</span>
              <span className="decision__count">
                {index + 1} / {hero.decisions.length}
              </span>
            </div>

            <div className="decision__body">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={decision.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: allowed ? 0.32 : 0 }}
                >
                  <p className="decision__agent">
                    {decision.agent}
                    <span>{decision.source}</span>
                  </p>
                  <p className={`status status--${decision.tone}`}>{decision.status}</p>
                  <p className="decision__line">{decision.line}</p>
                  <p className="decision__outcome">{decision.outcome}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="decision__pager" role="group" aria-label="Example reports">
              {hero.decisions.map((item, position) => (
                <button
                  key={item.id}
                  type="button"
                  className="decision__dot"
                  aria-label={`Show example ${position + 1} of ${hero.decisions.length}: ${item.agent}, ${item.status}`}
                  aria-pressed={position === index}
                  onClick={() => {
                    setIndex(position);
                    setCycling(false);
                  }}
                />
              ))}
            </div>
            <span className="decision__port" aria-hidden="true" />
          </div>
          <p className="hero__note">{hero.cardNote}</p>
        </div>
      </div>
    </section>
  );
}
