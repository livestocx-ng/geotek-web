import { notFound } from "next/navigation";
import Link from "next/link";
import { applications, products } from "@/content/site";
import { applicationShareImage, createPageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) return {};
  return createPageMetadata({
    title: product.name,
    description: product.summary,
    path: product.href,
    image: applicationShareImage(product.applications[0]),
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();

  const relatedApps = applications.filter((app) =>
    product.applications.includes(app.slug),
  );

  return (
    <SiteFrame>
      <section className="bg-background pt-28 pb-12 sm:pt-36 sm:pb-16">
        <Container>
          <Reveal y={20}>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {relatedApps.map((app) => (
                <Link
                  key={app.slug}
                  href={`/applications/${app.slug}`}
                  className="text-sm font-medium text-text-interaction hover:underline"
                >
                  {app.title}
                </Link>
              ))}
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {product.name}
            </h1>
            <p className="mt-3 text-base font-medium text-muted-foreground sm:text-lg">
              {product.category}
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              {product.summary}
            </p>
            <div className="mt-8">
              <ButtonLink href="/contact-us" arrow>
                {product.badge === "Consultancy" ? "Contact us here" : `Configure ${product.name}`}
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-secondary py-14 sm:py-20">
        <Container>
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-4xl">What you get</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {product.whatYouGet.map((item, index) => (
              <RevealItem
                key={item.title}
                index={index}
                className="rounded-3xl border border-border bg-card p-5 shadow-[var(--shadow-soft)] sm:p-6"
              >
                <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.body}</p>
              </RevealItem>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-background py-14 sm:py-20">
        <Container className="max-w-3xl">
          <Reveal>
            {product.body.map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-relaxed text-muted-foreground first:mt-0 sm:text-lg">
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 flex flex-wrap gap-2">
              {product.parameters.map((parameter) => (
                <li
                  key={parameter}
                  className="rounded-full border border-border bg-secondary px-3 py-1.5 text-sm font-medium text-foreground"
                >
                  {parameter}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <MidCta />
    </SiteFrame>
  );
}
