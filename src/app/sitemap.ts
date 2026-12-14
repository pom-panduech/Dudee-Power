import type { MetadataRoute } from "next";
import { serviceContent } from "@/content/services";
import { portfolio, projectCover, projectHref, projectImages } from "@/content/portfolio";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => `${siteConfig.url}${path}`;

  return [
    { url: url("/"), lastModified, changeFrequency: "weekly", priority: 1, images: [url("/projects/pole-top-pqm-zero-export/01.jpg")] },
    { url: url("/services"), lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...serviceContent.map((s) => ({
      url: url(`/services/${s.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [url(s.heroImage)],
    })),
    { url: url("/portfolio"), lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...portfolio.map((c) => ({
      url: url(`/portfolio/${c.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      images: c.projects.map((p) => url(projectCover(p))),
    })),
    ...portfolio.flatMap((c) =>
      c.projects.map((p) => ({
        url: url(projectHref(c.slug, p.slug)),
        lastModified,
        changeFrequency: "yearly" as const,
        priority: 0.6,
        images: projectImages(p).map(url),
      }))
    ),
    { url: url("/about"), lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: url("/contact"), lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
