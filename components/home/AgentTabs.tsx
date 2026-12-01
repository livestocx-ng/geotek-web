"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Tabs } from "@mantine/core";
import { motion, useInView } from "framer-motion";
import { Typed } from "@/components/motion/Typed";
import { useMotionAllowed } from "@/components/motion/useMotionAllowed";
import { ArrowRight } from "@/components/ui/icons";
import { agents, home, labels, type AgentId } from "@/content/site";

const copy = home.agents;

export function AgentTabs() {
  const [active, setActive] = useState<AgentId>(agents[0].id);
  const frame = useRef<HTMLDivElement>(null);
  const seen = useInView(frame, { once: true, amount: 0.35 });
  const allowed = useMotionAllowed();

  return (
    <Tabs
      unstyled
      value={active}
      onChange={(value) => value && setActive(value as AgentId)}
      keepMounted={false}
      classNames={{ root: "agents", list: "agents__list", tab: "agents__tab", panel: "agents__panel" }}
    >
      <Tabs.List aria-label={copy.eyebrow}>
        {agents.map((agent) => (
          <Tabs.Tab key={agent.id} value={agent.id}>
            <span className="agents__tab-name">{agent.name}</span>
            <span className="agents__tab-domain">{agent.domain}</span>
          </Tabs.Tab>
        ))}
      </Tabs.List>

      <div ref={frame}>
        {agents.map((agent) => (
          <Tabs.Panel key={agent.id} value={agent.id}>
            <motion.div
              className="agents__grid"
              initial={allowed ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.21, 0.6, 0.25, 1] }}
            >
              <div className="agents__about">
                <h3>{agent.name}</h3>
                <p className="agents__summary">{agent.summary}</p>

                <p className="agents__label">{copy.missionsLabel}</p>
                <ol className="missions">
                  {agent.missions.map((mission, index) => (
                    <li key={mission.title}>
                      <span className="missions__index" aria-hidden="true">
                        0{index + 1}
                      </span>
                      <div>
                        <h4>{mission.title}</h4>
                        <p>{mission.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                <Link href={agent.href} className="text-link">
                  {copy.more}
                  <span className="sr-only">: {agent.name}</span>
                  <ArrowRight />
                </Link>
              </div>

              <div className="exchange">
                <p className="exchange__flag">
                  <span className="tag tag--ink">{labels.example}</span>
                  {labels.exampleNote}
                </p>
                <p className="exchange__label">{copy.questionLabel}</p>
                <p className="exchange__question">{agent.example.question}</p>
                <p className="exchange__label">{copy.answerLabel}</p>
                <p className="exchange__answer">
                  <Typed text={agent.example.answer} start={seen} />
                </p>
              </div>
            </motion.div>
          </Tabs.Panel>
        ))}
      </div>
    </Tabs>
  );
}
