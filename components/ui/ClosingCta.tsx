import { ButtonLink } from "@/components/ui/ButtonLink";
import { actions, home } from "@/content/site";

type Props = {
  title?: string;
  body?: string;
  /** The Monitor page ends on one action only: the link to the live dashboard. */
  dashboardOnly?: boolean;
};

/** The dark closing band. Pages end on the same two actions as the hero. */
export function ClosingCta({
  title = home.cta.title,
  body = home.cta.body,
  dashboardOnly = false,
}: Props) {
  return (
    <section className="cta band--ink">
      <div className="wrap cta__inner">
        <h2>{title}</h2>
        <p className="lede">{body}</p>
        <div className="actions">
          {dashboardOnly ? (
            <ButtonLink href={actions.dashboard.href} size="lg">
              {actions.dashboard.label}
            </ButtonLink>
          ) : (
            <>
              <ButtonLink href={actions.demo.href} size="lg">
                {actions.demo.label}
              </ButtonLink>
              <ButtonLink href={actions.monitor.href} size="lg" variant="ghost">
                {actions.monitor.label}
              </ButtonLink>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
