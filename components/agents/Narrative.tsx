"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { Typed } from "@/components/motion/Typed";
import { labels } from "@/content/site";

type Props = {
  label: string;
  status: string;
  tone: "ok" | "alert";
  text: string;
};

/** An example agent report that types itself out when it scrolls into view. */
export function Narrative({ label, status, tone, text }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div ref={ref} className="narrative on-ink">
      <div className="narrative__top">
        <span className="narrative__label">{label}</span>
        <span className={`status status--${tone}`}>{status}</span>
      </div>
      <p className="narrative__text">
        <Typed text={text} start={seen} speed={70} />
      </p>
      <p className="narrative__flag">
        <span className="tag tag--ink">{labels.example}</span>
        {labels.exampleNote}
      </p>
    </div>
  );
}
