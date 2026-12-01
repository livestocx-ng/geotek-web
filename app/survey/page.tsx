import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { StrataSceneSlot } from "@/components/scenes/SceneSlots";
import { strataColours } from "@/components/scenes/strata";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { PageIntro } from "@/components/ui/PageIntro";
import { actions, labels, surveyPage } from "@/content/site";

export const metadata: Metadata = {
  title: surveyPage.intro.eyebrow,
  description: surveyPage.intro.lede,
};

export default function SurveyPage() {
  const { intro, pipeline, column, limits } = surveyPage;

  return (
    <>
      <PageIntro {...intro}>
        <ButtonLink href={actions.demo.href} size="lg">
          {actions.demo.label}
        </ButtonLink>
      </PageIntro>

      <section className="band" aria-labelledby="pipeline-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{pipeline.eyebrow}</p>
            <h2 id="pipeline-title">{pipeline.title}</h2>
          </Reveal>
          <ol className="pipeline">
            {pipeline.steps.map((step, index) => (
              <li key={step.id} id={step.id}>
                <Reveal delay={index * 0.05} className="pipeline__step">
                  <span className="pipeline__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div className="pipeline__head">
                    <h3>{step.title}</h3>
                    <span className="tag">{step.agent}</span>
                  </div>
                  <p>{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--ink" aria-labelledby="column-title">
        <div className="wrap column">
          <div className="column__visual">
            <div className="column__scene">
              <StrataSceneSlot />
            </div>
            <ul className="column__legend">
              {column.layers.map((layer) => (
                <li key={layer.id}>
                  <span style={{ background: strataColours[layer.id] }} aria-hidden="true" />
                  {layer.label}
                </li>
              ))}
            </ul>
            <p className="column__caption">{column.caption}</p>
          </div>

          <Reveal className="column__text">
            <p className="eyebrow">{column.eyebrow}</p>
            <h2 id="column-title">{column.title}</h2>
            <p className="lede">{column.body}</p>

            <div className="output">
              <p className="output__flag">
                <span className="tag tag--ink">{labels.example}</span>
                {labels.exampleNote}
              </p>
              <dl>
                {column.output.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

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
