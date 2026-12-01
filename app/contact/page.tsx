import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PageIntro } from "@/components/ui/PageIntro";
import { actions, contactPage } from "@/content/site";

export const metadata: Metadata = {
  title: contactPage.intro.eyebrow,
  description: contactPage.intro.lede,
};

export default function ContactPage() {
  const { intro, aside } = contactPage;

  return (
    <>
      <PageIntro {...intro} />

      <section className="band band--white">
        <div className="wrap contact">
          <ContactForm />

          <aside className="contact__aside">
            <h2>{aside.title}</h2>
            <p>{aside.body}</p>
            <ButtonLink href={actions.dashboard.href} variant="line">
              {actions.dashboard.label}
            </ButtonLink>
          </aside>
        </div>
      </section>
    </>
  );
}
