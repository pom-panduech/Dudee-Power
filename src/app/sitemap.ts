import type { MetadataRoute } from "next";
import { portfolioCategories, services, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => `${siteConfig.url}${path}`;

  return [
    { url: url("/"), lastModified, changeFrequency: "weekly", priority: 1, images: [url("/hero-bg.jpg")] },
    { url: url("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: url(s.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [url(s.image)],
    })),
    { url: url("/portfolio"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...portfolioCategories.map((p) => ({
      url: url(p.href),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: url("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/contact"), lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
