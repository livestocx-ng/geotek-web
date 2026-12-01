import type { Metadata } from "next";
import { Narrative } from "@/components/agents/Narrative";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { PageIntro } from "@/components/ui/PageIntro";
import { actions, agentsPage } from "@/content/site";

export const metadata: Metadata = {
  title: agentsPage.intro.eyebrow,
  description: agentsPage.intro.lede,
};

export default function AgentsPage() {
  const { intro, report, details, limits } = agentsPage;

  return (
    <>
      <PageIntro {...intro}>
        <ButtonLink href={actions.demo.href} size="lg">
          {actions.demo.label}
        </ButtonLink>
        <ButtonLink href={actions.monitor.href} size="lg" variant="ghost">
          {actions.monitor.label}
        </ButtonLink>
      </PageIntro>

      <section className="band" aria-labelledby="report-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{report.eyebrow}</p>
            <h2 id="report-title">{report.title}</h2>
          </Reveal>
          <ol className="steps">
            {report.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.07} className="step">
                  <span className="step__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {details.map((agent) => (
        <section
          key={agent.id}
          id={agent.id}
          className="band band--white agent"
          aria-labelledby={`${agent.id}-title`}
        >
          <div className="wrap agent__grid">
            <Reveal className="agent__about">
              <p className="eyebrow">{agent.domain}</p>
              <h2 id={`${agent.id}-title`}>{agent.name}</h2>
              <p className="lede">{agent.summary}</p>

              <h3 className="label">{agentsPage.inputsLabel}</h3>
              <ul className="plain-list">
                {agent.inputs.map((input) => (
                  <li key={input}>{input}</li>
                ))}
              </ul>

              {agent.bands.length > 0 && (
                <>
                  <h3 className="label">{agentsPage.bandLabel}</h3>
                  <dl className="bands">
                    {agent.bands.map((band) => (
                      <div key={band.size}>
                        <dt>{band.size}</dt>
                        <dd>{band.flow}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
            </Reveal>

            <Reveal delay={0.1} className="agent__detail">
              <h3 className="label">{agentsPage.statusesLabel}</h3>
              <ul className="statuses">
                {agent.statuses.map((status) => (
                  <li key={status.word}>
                    <span className={`status status--light status--${status.tone}`}>
                      {status.word}
                    </span>
                    <p>{status.meaning}</p>
                    <p className="statuses__next">{status.next}</p>
                  </li>
                ))}
              </ul>

              <Narrative
                label={agentsPage.narrativeLabel}
                status={agent.narrativeStatus}
                tone={agent.statuses.find((s) => s.word === agent.narrativeStatus)?.tone ?? "ok"}
                text={agent.narrative}
              />
            </Reveal>
          </div>
        </section>
      ))}

      <section className="band" aria-labelledby="limits-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{limits.eyebrow}</p>
            <h2 id="limits-title">{limits.title}</h2>
          </Reveal>
          <ul className="limits">
            {limits.items.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.06} className="limit">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
