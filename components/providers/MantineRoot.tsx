"use client";

import { MantineProvider } from "@mantine/core";

export function MantineRoot({ children }: { children: React.ReactNode }) {
  return <MantineProvider forceColorScheme="light">{children}</MantineProvider>;
}
