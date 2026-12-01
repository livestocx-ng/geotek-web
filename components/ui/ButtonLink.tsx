"use client";

import Link from "next/link";
import { Button, type ButtonProps } from "@mantine/core";
import { labels } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "./icons";

type Props = Omit<ButtonProps, "variant"> & {
  href: string;
  variant?: "signal" | "ink" | "ghost" | "line";
  arrow?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

/** A button that navigates. Links that leave the site open in a new tab and say so. */
export function ButtonLink({ href, variant = "signal", arrow = true, children, ...rest }: Props) {
  const external = href.startsWith("http");

  if (external) {
    return (
      <Button
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        variant={variant}
        rightSection={arrow ? <ArrowUpRight /> : undefined}
        {...rest}
      >
        {children}
        <span className="sr-only"> ({labels.externalHint})</span>
      </Button>
    );
  }

  return (
    <Button
      component={Link}
      href={href}
      variant={variant}
      rightSection={arrow ? <ArrowRight /> : undefined}
      {...rest}
    >
      {children}
    </Button>
  );
}
