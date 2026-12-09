import Link from "next/link";
import { brand, contact, footer, social } from "@/content/site";
import { BrandLogo } from "@/components/shell/BrandLogo";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";

export function Footer() {
  return (
    <footer className="bg-[#071d29] text-primary-foreground">
      <Container className="flex max-w-7xl flex-col gap-12 py-14 sm:py-20 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
        <div className="flex max-w-md flex-col gap-4">
          <Link href="/" className="inline-flex items-center">
            <BrandLogo invert className="h-9 sm:h-10" />
          </Link>
          <p className="text-sm leading-relaxed tracking-tight text-primary-foreground/70">
            {footer.blurb}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            {/* <a
              href={`mailto:${contact.email}`}
              className="text-sky transition-colors hover:text-primary-foreground"
            >
              {contact.email}
            </a> */}
            {"phone" in contact && contact.phone ? (
              <>
                <span className="text-primary-foreground/35" aria-hidden>
                  |
                </span>
                <a
                  href={`tel:${(contact.phone as string).replace(/\s/g, "")}`}
                  className="text-sky transition-colors hover:text-primary-foreground"
                >
                  {contact.phone as string}
                </a>
              </>
            ) : null}
          </div>
          <div className="mt-2 flex flex-col gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-foreground">
              Address
            </h4>
            <p className="text-sm leading-relaxed text-primary-foreground/65">
              {contact.address.join(" ")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:gap-x-14 lg:grid-cols-4 lg:shrink-0 lg:gap-x-12">
          {footer.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                {column.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary-foreground/65 transition-colors hover:text-primary-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-primary-foreground/65 transition-colors hover:text-primary-foreground"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-primary-foreground">
              Contact
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-primary-foreground/65">
              <li>
                <Link
                  href="/contact-us"
                  className="transition-colors hover:text-primary-foreground"
                >
                  Get in touch
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="transition-colors hover:text-primary-foreground"
                >
                  {contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      <Container className="flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-primary-foreground/15 py-6 text-xs text-primary-foreground/60">
        <p>{brand.copyright}</p>
        <div className="flex items-center gap-4 sm:gap-5">
          <ul className="flex items-center gap-3">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/18 text-primary-foreground/55 transition-[border-color,color,transform] duration-200 hover:border-white/40 hover:text-primary-foreground"
                >
                  <SocialIcon label={item.label} />
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="font-semibold text-primary-foreground">
            EN
          </button>
        </div>
      </Container>
    </footer>
  );
}
