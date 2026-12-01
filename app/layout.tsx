import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Host_Grotesk } from "next/font/google";
import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import "@mantine/core/styles.css";
import "@mantine/nprogress/styles.css";
import "./globals.css";
import "./styles/shell.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/monitor.css";
import { MantineRoot } from "@/components/providers/MantineRoot";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { brand } from "@/content/site";

const display = Host_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://geotekwater.com"),
  title: {
    default: brand.title,
    template: "%s | Geotek",
  },
  description: brand.description,
  openGraph: {
    title: brand.title,
    description: brand.description,
    siteName: brand.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#050e1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      {...mantineHtmlProps}
      className={`${display.variable} ${text.variable}`}
    >
      <head>
        <ColorSchemeScript forceColorScheme="light" />
      </head>
      <body>
        <MantineRoot>
          <SiteFrame>{children}</SiteFrame>
        </MantineRoot>
      </body>
    </html>
  );
}
