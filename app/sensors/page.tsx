import { products, sensorsPage } from "@/content/site";
import { createPageMetadata } from "@/lib/seo";
import { Applications } from "@/components/home/Applications";
import { Container } from "@/components/ui/Container";
import { MidCta } from "@/components/ui/MidCta";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SiteFrame } from "@/components/shell/SiteFrame";

export const metadata = createPageMetadata({
  title: "Sensors",
  description: sensorsPage.lede,
  path: "/sensors",
});

function isIncluded(parameter: string, productParameters: readonly string[]) {
  return productParameters.some(
    (item) =>
      parameter
        .toLowerCase()
        .includes(item.toLowerCase().replace("and more", "").trim()) ||
      item
        .toLowerCase()
        .includes(parameter.toLowerCase().split(" ")[0] ?? ""),
  );
}

export default function SensorsPage() {
  return (
    <SiteFrame>
      <PageHero title={sensorsPage.title} lede={sensorsPage.lede} />

      <section className="bg-background pb-14 sm:pb-20">
        <Container>
          <div className="grid gap-4 md:hidden">
            {products.map((product, index) => (
              <RevealItem
                key={product.slug}
                index={index}
                className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]"
              >
                <h2 className="font-display text-lg font-semibold">{product.name}</h2>
                <ul className="mt-4 space-y-2">
                  {sensorsPage.parameters.map((parameter) => {
                    const included = isIncluded(parameter, product.parameters);
                    return (
                      <li
                        key={parameter}
                        className="flex items-start justify-between gap-4 border-t border-border/70 pt-2 text-sm first:border-t-0 first:pt-0"
                      >
                        <span className="text-muted-foreground">{parameter}</span>
                        <span
                          className={
                            included
                              ? "shrink-0 font-medium text-foreground"
                              : "shrink-0 text-muted-foreground"
                          }
                        >
                          {included ? "Included" : "—"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </RevealItem>
            ))}
          </div>

          <Reveal y={28} scale={0.99} className="hidden md:block">
            <div className="overflow-x-auto rounded-3xl border border-border bg-card shadow-[var(--shadow-soft)]">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-secondary text-foreground">
                  <tr>
                    <th className="px-4 py-4 font-semibold">Parameter</th>
                    {products.map((product) => (
                      <th key={product.slug} className="px-4 py-4 font-semibold">
                        {product.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sensorsPage.parameters.map((parameter) => (
                    <tr key={parameter} className="border-t border-border">
                      <td className="px-4 py-3 font-medium">{parameter}</td>
                      {products.map((product) => {
                        const included = isIncluded(parameter, product.parameters);
                        return (
                          <td
                            key={product.slug}
                            className="px-4 py-3 text-muted-foreground"
                          >
                            {included ? "Included" : "—"}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <p className="mt-4 text-sm text-muted-foreground">
            Cells mark parameters commonly used by each Geotek product layer.
            Configurations vary by site and programme.
          </p>
        </Container>
      </section>

      <Applications />
      <MidCta />
    </SiteFrame>
  );
}
