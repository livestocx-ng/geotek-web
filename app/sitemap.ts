import type { MetadataRoute } from "next";
import { products } from "@/content/site";
import { siteUrl } from "@/lib/seo";

const paths = [
  "/",
  "/our-story",
  "/impact",
  "/applications/groundwater-exploration",
  "/applications/infrastructure-monitoring",
  "/applications/community-governance",
  "/monitoring-systems",
  "/monitor",
  "/sensors",
  "/graph-generator",
  "/contact-us",
  "/privacy-policy",
  "/terms-of-service",
  ...products.map((product) => product.href),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(),
  }));
}
