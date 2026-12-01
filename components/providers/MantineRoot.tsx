"use client";

import { Suspense } from "react";
import { MantineProvider } from "@mantine/core";
import { theme } from "@/theme/theme";
import { RouteProgress } from "./RouteProgress";

export function MantineRoot({ children }: { children: React.ReactNode }) {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      <Suspense fallback={null}>
        <RouteProgress />
      </Suspense>
      {children}
    </MantineProvider>
  );
}
