"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Burger, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Mark } from "@/components/ui/icons";
import { actions, brand, nav } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [opened, { toggle, close }] = useDisclosure(false);

  return (
    <header className="site-header on-ink">
      <div className="wrap site-header__row">
        <Link href="/" className="brand" aria-label={`${brand.name} home`}>
          <Mark />
          <span>{brand.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="site-nav__link"
              aria-current={pathname === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <ButtonLink href={actions.demo.href} size="sm" arrow={false}>
            {actions.demo.label}
          </ButtonLink>
        </div>

        <Burger
          className="site-header__burger"
          opened={opened}
          onClick={toggle}
          color="var(--on-ink)"
          size="sm"
          aria-label={opened ? "Close menu" : "Open menu"}
        />
      </div>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size="100%"
        title={
          <span className="brand">
            <Mark />
            <span>{brand.name}</span>
          </span>
        }
        classNames={{
          content: "menu on-ink",
          header: "menu__header",
          body: "menu__body",
          close: "menu__close",
        }}
        closeButtonProps={{ "aria-label": "Close menu" }}
      >
        <nav aria-label="Menu">
          <ul className="menu__list">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="menu__link"
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu__actions">
          <ButtonLink href={actions.demo.href} onClick={close} fullWidth>
            {actions.demo.label}
          </ButtonLink>
          <ButtonLink href={actions.monitor.href} variant="ghost" fullWidth>
            {actions.monitor.label}
          </ButtonLink>
        </div>
      </Drawer>
    </header>
  );
}
