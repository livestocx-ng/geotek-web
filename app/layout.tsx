import type { Metadata } from "next";
import { ColorSchemeScript, mantineHtmlProps } from "@mantine/core";
import { Inter, Outfit } from "next/font/google";
import { brand } from "@/content/site";
import { siteUrl, twitterSite } from "@/lib/seo";
import { MantineRoot } from "@/components/providers/MantineRoot";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: brand.title, template: "%s | Geotek" },
  description: brand.description,
  applicationName: brand.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_NG",
    title: brand.title,
    description: brand.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    site: twitterSite,
    title: brand.title,
    description: brand.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      {...mantineHtmlProps}
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <ColorSchemeScript forceColorScheme="light" />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MantineRoot>{children}</MantineRoot>
      </body>
    </html>
  );
}
