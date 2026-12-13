import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // ถ้าไม่ใช่ production (เช่น preview deploy บน Vercel) ให้ห้าม index กันเนื้อหาซ้ำ
  const isPreview = process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
  if (isPreview) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    // ห้าม disallow /_next/ — Google ต้องโหลด CSS/JS/รูปเพื่อ render หน้า
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
