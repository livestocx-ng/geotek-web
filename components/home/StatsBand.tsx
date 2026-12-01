import { Counter } from "@/components/motion/Counter";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { dashboardHost, dashboardUrl, home, labels } from "@/content/site";

const { stats } = home;

export function StatsBand() {
  return (
    <section className="band band--white" aria-labelledby="stats-title">
      <div className="wrap">
        <h2 id="stats-title" className="eyebrow">
          {stats.title}
        </h2>
        <dl className="stats">
          {stats.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.08} className="stats__item">
              {/* Label first in the markup, figure first on screen (see .stats__item). */}
              <dt className="stats__label">{item.label}</dt>
              <dd className="stats__value">
                <Counter value={item.value} suffix={item.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="stats__source">
          {stats.source}{" "}
          <a href={dashboardUrl} target="_blank" rel="noopener noreferrer" className="text-link">
            {dashboardHost}
            <ArrowUpRight size={14} />
            <span className="sr-only"> ({labels.externalHint})</span>
          </a>
        </p>
      </div>
    </section>
  );
}
