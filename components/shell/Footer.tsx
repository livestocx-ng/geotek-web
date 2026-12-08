import Link from "next/link";
import { brand, contact, footer, social } from "@/content/site";
import { BrandLogo } from "@/components/shell/BrandLogo";
import { Container } from "@/components/ui/Container";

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
            <a
              href={`mailto:${contact.email}`}
              className="text-sky transition-colors hover:text-primary-foreground"
            >
              {contact.email}
            </a>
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

        <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:grid-cols-3 sm:gap-x-14 lg:shrink-0 lg:gap-x-16">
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

function SocialIcon({ label }: { label: string }) {
  switch (label) {
    case "Facebook":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M7 10v4h3v7h4v-7h3l1-4h-4v-2a1 1 0 0 1 1-1h3V5h-3a5 5 0 0 0-5 5v2H7z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "X":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M18.9 3H21l-6.56 7.49L22 21h-6.2l-4.86-6.35L5.4 21H3.28l7.01-8.01L2 3h6.36l4.4 5.83L18.9 3zm-1.09 16.2h1.72L7.3 4.7H5.46l12.35 14.5z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 1 0-4 0M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
