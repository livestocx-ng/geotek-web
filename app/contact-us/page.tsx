import { contact, contactPage } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Get in touch",
  description: contactPage.lede,
  path: "/contact-us",
});

export default function ContactPage() {
  return (
    <SiteFrame>
      <section className="relative isolate overflow-hidden bg-[oklch(97.8%_0.012_220)] pt-28 pb-14 sm:pt-36 sm:pb-20">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 65% 50% at 85% 12%, color-mix(in oklab, oklch(82% 0.06 230) 48%, transparent), transparent 70%), radial-gradient(ellipse 45% 40% at 8% 88%, color-mix(in oklab, oklch(86% 0.04 215) 38%, transparent), transparent 65%), linear-gradient(180deg, oklch(98.6% 0.005 229) 0%, oklch(96.2% 0.016 222) 100%)",
          }}
          aria-hidden
        />
        <div
          className="cases-hero-grid pointer-events-none absolute inset-0 opacity-[0.2]"
          aria-hidden
        />

        <Container className="relative z-10">
          {/* <p className="gw-fade gw-fade-delay-1 text-sm font-semibold uppercase tracking-[0.16em] text-text-interaction">
            {contactPage.eyebrow}
          </p> */}
          <h1 className="gw-fade gw-fade-delay-2 mt-4 max-w-4xl font-display text-[clamp(2.5rem,8vw,4.75rem)] font-bold leading-[0.95] tracking-[-0.035em] text-foreground">
            {contactPage.title}
          </h1>
          <p className="gw-fade gw-fade-delay-3 mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:mt-8 sm:text-lg">
            {contactPage.lede}
          </p>

          <dl className="gw-fade gw-fade-delay-4 mt-10 grid max-w-3xl gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5">
            <div className="rounded-2xl border border-border bg-background/70 px-5 py-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {contactPage.responseTime.label}
              </dt>
              <dd className="mt-2 font-display text-base font-semibold text-foreground sm:text-lg">
                {contactPage.responseTime.value}
              </dd>
            </div>
            <div className="rounded-2xl border border-border bg-background/70 px-5 py-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {contactPage.channel.label}
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${contact.email}`}
                  className="break-all font-display text-base font-semibold text-foreground hover:text-text-interaction sm:text-lg"
                >
                  {contactPage.channel.value}
                </a>
              </dd>
            </div>
          </dl>
        </Container>
      </section>

      <ContactForm />
    </SiteFrame>
  );
}
