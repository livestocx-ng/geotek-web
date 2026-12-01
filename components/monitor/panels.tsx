import { MapSceneSlot } from "@/components/scenes/SceneSlots";
import { labels, monitorPage } from "@/content/site";

/**
 * Static previews of Geotek Monitor features.
 *
 * Nothing in this file is interactive or live. Each panel is exposed to assistive
 * technology as a single labelled image, things that look like buttons are plain
 * spans, and every panel carries a visible "Preview · Sample data" tag.
 * The only working control on the Monitor page is the link to the live dashboard.
 */

const { sample, panels, riskLabels, mapCaption } = monitorPage;
const risks = ["low", "medium", "high"] as const;

function Frame({
  panel,
  children,
  className,
}: {
  panel: { name: string; description: string };
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className ? `preview ${className}` : "preview"}>
      <div className="preview__bar">
        <span className="preview__name">{panel.name}</span>
        <span className="tag tag--ink preview__tag">
          {labels.preview} · {labels.previewNote}
        </span>
      </div>
      <div
        className="preview__body"
        role="img"
        aria-label={`${labels.preview} of ${panel.name}. ${labels.previewNote}. ${panel.description}`}
      >
        <div aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}

export function StatesPanel({ limit }: { limit?: number }) {
  return (
    <Frame panel={panels.states}>
      <ul className="states">
        {sample.states.slice(0, limit).map((state) => (
          <li key={state.name} className="states__row">
            <span className="states__name">{state.name}</span>
            <span className={`risk risk--${state.risk}`}>{riskLabels[state.risk]}</span>
            <span className="states__bar">
              <span style={{ width: `${state.uptime}%` }} />
            </span>
            <span className="states__uptime">{state.uptime}%</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function InsightsPanel({ limit }: { limit?: number }) {
  return (
    <Frame panel={panels.insights}>
      <ul className="insights">
        {sample.insights.slice(0, limit).map((insight) => (
          <li key={insight.id} className={`insights__card insights__card--${insight.level}`}>
            <div className="insights__top">
              <span className="insights__title">{insight.title}</span>
              <span className="insights__time">{insight.time}</span>
            </div>
            <p>{insight.body}</p>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function SummaryPanel() {
  return (
    <Frame panel={panels.summary}>
      <ul className="summary">
        {sample.summary.map((item) => (
          <li key={item.label} className="summary__tile">
            <span className="summary__label">{item.label}</span>
            <span className="summary__value">{item.value}</span>
            <span className="summary__change">{item.change}</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

export function MapPanel() {
  return (
    <Frame panel={panels.map} className="preview--map">
      <div className="mapview">
        <MapSceneSlot />
        <div className="mapview__layers">
          {sample.mapLayers.map((layer, index) => (
            <span key={layer} className={index === 0 ? "is-on" : undefined}>
              {layer}
            </span>
          ))}
        </div>
        <ul className="mapview__legend">
          {risks.map((risk) => (
            <li key={risk} className={`risk risk--${risk}`}>
              {riskLabels[risk]}
            </li>
          ))}
        </ul>
      </div>
      <p className="preview__caption">{mapCaption}</p>
    </Frame>
  );
}

export function AppPanel() {
  return (
    <Frame panel={panels.app}>
      <div className="appview">
        <div className="phone">
          <span className="phone__speaker" />
          <span className="phone__title">{sample.app.title}</span>
          <span className="status status--ok">{sample.app.status}</span>
          <span className="phone__line" />
          <span className="phone__line phone__line--short" />
          <span className="phone__line" />
        </div>
        <div className="appview__side">
          <span className="appview__badge">{sample.app.badge}</span>
          <span className="appview__store">{sample.app.platform}</span>
        </div>
      </div>
    </Frame>
  );
}

export function RequestPanel() {
  return (
    <Frame panel={panels.request}>
      <div className="request">
        <span className="request__input" />
        <span className="request__input" />
        <span className="request__input request__input--tall" />
        <span className="request__button">{sample.requestButton}</span>
      </div>
    </Frame>
  );
}
