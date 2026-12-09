import type { Metadata } from "next";
import { brand } from "@/content/site";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://geotekwater.com";

export const twitterSite = "@Geotekwater";

export type ShareImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: ShareImage;
};

export const shareImages = {
  home: {
    url: "/media/hero-field-poster.jpg",
    alt: "Field crew at a Geotek water site",
  },
  about: {
    url: "/media/about/joshua-ichor.jpg",
    alt: "Joshua Ichor, founder of Geotek",
  },
  impact: {
    url: "/media/cases/bbc-storyworks-01.jpg",
    alt: "Joshua Ichor and a teammate with a Geotek Borehole Monitor during BBC StoryWorks filming",
  },
  groundwater: {
    url: "/media/applications/groundwater/borehole-1.jpg",
    alt: "Groundwater exploration at a borehole site",
  },
  infrastructure: {
    url: "/media/applications/infrastructure/electronics-sensor.jpg",
    alt: "Sensor electronics used to monitor water infrastructure",
  },
  community: {
    url: "/media/applications/community/water-point-nigeria.jpg",
    alt: "Child drinking from a hand-pump borehole spout in rural Nigeria",
  },
  monitoringSystems: {
    url: "/media/products/monitoring-systems-hero-poster.jpg",
    alt: "Geotek monitoring system in the field",
  },
} as const satisfies Record<string, ShareImage>;

const applicationShareImages: Record<string, ShareImage> = {
  "groundwater-exploration": shareImages.groundwater,
  "infrastructure-monitoring": shareImages.infrastructure,
  "community-governance": shareImages.community,
};

export function applicationShareImage(slug: string | undefined) {
  if (!slug) return undefined;
  return applicationShareImages[slug];
}

const defaultShareImage: ShareImage = {
  url: "/opengraph-image",
  alt: `${brand.name} — ${brand.tagline}`,
  width: 1200,
  height: 630,
};

function socialTitle(title: string) {
  return title.includes(" | ") ? title : `${title} | ${brand.name}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = defaultShareImage,
}: PageMetadataInput): Metadata {
  const brandedTitle = socialTitle(title);
  const images = [
    {
      url: image.url,
      alt: image.alt,
      ...(image.width != null ? { width: image.width } : {}),
      ...(image.height != null ? { height: image.height } : {}),
    },
  ];

  return {
    title: title.includes(" | ") ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: brand.name,
      locale: "en_NG",
      url: path,
      title: brandedTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: twitterSite,
      title: brandedTitle,
      description,
      images,
    },
  };
}
