import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ClosingCta } from "@/components/ui/ClosingCta";
import { Media } from "@/components/ui/Media";
import { PageIntro } from "@/components/ui/PageIntro";
import { logos, media } from "@/content/media";
import { actions, companyPage } from "@/content/site";

export const metadata: Metadata = {
  title: companyPage.intro.eyebrow,
  description: companyPage.intro.lede,
};

export default function CompanyPage() {
  const { intro, field, principles, partners } = companyPage;

  return (
    <>
      <PageIntro {...intro}>
        <ButtonLink href={actions.demo.href} size="lg">
          {actions.demo.label}
        </ButtonLink>
      </PageIntro>

      <section className="band" aria-labelledby="field-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{field.eyebrow}</p>
            <h2 id="field-title">{field.title}</h2>
          </Reveal>

          <Reveal>
            <Media slot={media.field} ratio="16 / 9" sizes="(min-width: 80em) 1200px, 100vw" />
          </Reveal>

          <ul className="field">
            {field.items.map((item, index) => (
              <li key={item.id}>
                <Reveal delay={index * 0.06} className="field__item">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                  <p className="field__agent">
                    <span>{field.agentLabel}</span>
                    {item.agent}
                  </p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band--ink" aria-labelledby="principles-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{principles.eyebrow}</p>
            <h2 id="principles-title">{principles.title}</h2>
          </Reveal>
          <ol className="principles">
            {principles.items.map((item, index) => (
              <li key={item.title}>
                <Reveal delay={index * 0.08} className="principle">
                  <span className="principle__index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="partners" className="band band--white" aria-labelledby="partners-title">
        <div className="wrap">
          <Reveal className="section-head">
            <p className="eyebrow">{partners.eyebrow}</p>
            <h2 id="partners-title">{partners.title}</h2>
          </Reveal>
          <ul className="partners">
            {partners.items.map((item, index) => {
              const logo = logos[item.id];
              return (
                <li key={item.id}>
                  <Reveal delay={index * 0.08} className="partner">
                    <span className="tag">{item.kind}</span>
                    {logo ? (
                      <Image src={logo} alt={item.name} width={200} height={50} unoptimized />
                    ) : (
                      <h3>{item.name}</h3>
                    )}
                    <p>{item.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
