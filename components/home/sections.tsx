import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { InsightsPanel, MapPanel, StatesPanel } from "@/components/monitor/panels";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRight, ArrowUpRight, Check } from "@/components/ui/icons";
import { Media } from "@/components/ui/Media";
import { logos, media } from "@/content/media";
import { actions, dashboardHost, dashboardUrl, home, labels } from "@/content/site";
import { AgentTabs } from "./AgentTabs";

export function AudienceSplit() {
  const { audiences } = home;
  return (
    <section className="band" aria-labelledby="audiences-title">
      <div className="wrap">
        <Reveal className="section-head">
          <h2 id="audiences-title">{audiences.title}</h2>
        </Reveal>
        <ul className="audiences">
          {audiences.items.map((item, index) => (
            <li key={item.id}>
              <Reveal delay={index * 0.08} className="audience">
                <span className="audience__index" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <Link href={item.link.href} className="text-link">
                  {item.link.label}
                  <ArrowRight />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProofStrip() {
  const { proof } = home;
  return (
    <section className="proof" aria-label={proof.label}>
      <div className="wrap proof__row">
        {proof.items.map((item) => {
          const logo = logos[item.id];
          return (
            <p key={item.id} className="proof__item">
              <span className="proof__kind">{item.kind}</span>
              {logo ? (
                <Image src={logo} alt={item.name} width={160} height={40} unoptimized />
              ) : (
                <span className="proof__name">{item.name}</span>
              )}
            </p>
          );
        })}
      </div>
    </section>
  );
}

export function AgentsSection() {
  const copy = home.agents;
  return (
    <section className="band band--ink" aria-labelledby="agents-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="agents-title">{copy.title}</h2>
          <p className="lede">{copy.lede}</p>
        </Reveal>
        <AgentTabs />
      </div>
    </section>
  );
}

export function Capabilities() {
  const { capabilities } = home;
  const visuals: Record<string, React.ReactNode> = {
    monitoring: <Media slot={media.monitoringLoop} />,
    groundwater: <Media slot={media.groundwater} />,
    national: <MapPanel />,
  };

  return (
    <section className="band" aria-labelledby="capabilities-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{capabilities.eyebrow}</p>
          <h2 id="capabilities-title">{capabilities.title}</h2>
        </Reveal>

        <div className="capabilities">
          {capabilities.items.map((item) => (
            <article key={item.id} className="capability">
              <Reveal className="capability__text">
                <p className="capability__kicker">{item.kicker}</p>
                <h3>{item.title}</h3>
                <p className="capability__body">{item.body}</p>
                <ul className="checks">
                  {item.points.map((point) => (
                    <li key={point}>
                      <Check />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href={item.link.href} className="text-link">
                  {item.link.label}
                  <ArrowRight />
                </Link>
              </Reveal>
              <Reveal delay={0.1} className="capability__media">
                {visuals[item.id]}
              </Reveal>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MonitorPreview() {
  const copy = home.monitor;
  return (
    <section className="band" aria-labelledby="monitor-title">
      <div className="wrap monitor-teaser">
        <Reveal className="monitor-teaser__text">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="monitor-title">{copy.title}</h2>
          <p className="lede">
            {copy.body}{" "}
            <a href={dashboardUrl} target="_blank" rel="noopener noreferrer" className="text-link">
              {dashboardHost}
              <ArrowUpRight size={14} />
              <span className="sr-only"> ({labels.externalHint})</span>
            </a>
          </p>
          <div className="actions">
            <ButtonLink href={actions.dashboard.href} variant="ink">
              {actions.dashboard.label}
            </ButtonLink>
            <ButtonLink href={copy.tour.href} variant="line">
              {copy.tour.label}
            </ButtonLink>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="monitor-teaser__panels">
          <StatesPanel limit={4} />
          <InsightsPanel limit={2} />
        </Reveal>
      </div>
    </section>
  );
}

export function Testimonials() {
  const copy = home.testimonials;
  return (
    <section className="band band--white" aria-labelledby="voices-title">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 id="voices-title">{copy.title}</h2>
        </Reveal>
        <div className="quotes">
          {copy.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <figure className="quote">
                <blockquote>
                  <p>{item.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="quote__name">{item.name}</span>
                  <span>{item.place}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
