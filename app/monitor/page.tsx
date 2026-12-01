import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import {
  AppPanel,
  InsightsPanel,
  MapPanel,
  RequestPanel,
  StatesPanel,
  SummaryPanel,
} from "@/components/monitor/panels";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { ArrowUpRight } from "@/components/ui/icons";
import { PageIntro } from "@/components/ui/PageIntro";
import { actions, dashboardHost, dashboardUrl, labels, monitorPage } from "@/content/site";

export const metadata: Metadata = {
  title: monitorPage.intro.eyebrow,
  description: monitorPage.intro.lede,
};

const panels: Record<string, React.ReactNode> = {
  states: <StatesPanel />,
  insights: <InsightsPanel />,
  summary: <SummaryPanel />,
  map: <MapPanel />,
  app: <AppPanel />,
  request: <RequestPanel />,
};

export default function MonitorPage() {
  const { intro, tour, features, closing } = monitorPage;

  return (
    <>
      <PageIntro
        eyebrow={intro.eyebrow}
        title={intro.title}
        lede={
          <>
            {intro.lede} {intro.liveNote}{" "}
            <a href={dashboardUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              {dashboardHost}
              <ArrowUpRight size={14} />
              <span className="sr-only"> ({labels.externalHint})</span>
            </a>
          </>
        }
      >
        <ButtonLink href={actions.dashboard.href} size="lg">
          {actions.dashboard.label}
        </ButtonLink>
      </PageIntro>

      <section className="band band--white" aria-labelledby="tour-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{tour.eyebrow}</p>
            <h2 id="tour-title">{tour.title}</h2>
          </Reveal>

          <div className="tour">
            {features.map((feature, index) => (
              <article key={feature.id} id={feature.id} className="tour__row">
                <Reveal className="tour__text">
                  <span className="tour__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </Reveal>
                <Reveal delay={0.08} className="tour__panel">
                  {panels[feature.id]}
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingCta title={closing.title} body={closing.body} dashboardOnly />
    </>
  );
}
