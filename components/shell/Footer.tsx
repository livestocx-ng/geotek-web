import Link from "next/link";
import { ArrowUpRight, Mark } from "@/components/ui/icons";
import { brand, footer, labels } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer on-ink">
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" className="brand" aria-label={`${brand.name} home`}>
              <Mark />
              <span>{brand.name}</span>
            </Link>
            <p>{footer.line}</p>
          </div>

          {footer.columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="site-footer__title">{column.title}</h2>
              <ul className="site-footer__list">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="site-footer__title">{footer.live.title}</h2>
            <ul className="site-footer__list">
              <li>
                <a
                  href={footer.live.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-footer__live"
                >
                  {footer.live.label}
                  <ArrowUpRight size={14} />
                  <span className="sr-only"> ({labels.externalHint})</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="site-footer__legal">{brand.copyright}</p>
      </div>
    </footer>
  );
}
