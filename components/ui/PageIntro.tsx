type Props = {
  eyebrow: string;
  title: string;
  lede: React.ReactNode;
  /** Buttons under the lede. */
  children?: React.ReactNode;
  /** Optional visual on the right at desktop widths. */
  aside?: React.ReactNode;
};

/** The dark opening band on every inner page. */
export function PageIntro({ eyebrow, title, lede, children, aside }: Props) {
  return (
    <section className={aside ? "intro intro--split band--ink" : "intro band--ink"}>
      <div className="wrap intro__grid">
        <div className="intro__text">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="lede">{lede}</p>
          {children && <div className="actions">{children}</div>}
        </div>
        {aside && <div className="intro__aside">{aside}</div>}
      </div>
    </section>
  );
}
