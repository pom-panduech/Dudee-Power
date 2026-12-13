import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} - ${siteConfig.tagline}`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    lang: siteConfig.language,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0d2f6b",
    icons: [
      { src: "/logo.ico", sizes: "any", type: "image/x-icon" },
      { src: "/logo.jpg", sizes: "1048x922", type: "image/jpeg" },
    ],
  };
}
