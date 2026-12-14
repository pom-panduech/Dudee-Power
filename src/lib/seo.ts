import type { Metadata } from "next";
import { serviceContent } from "@/content/services";
import { fullAddress, siteConfig } from "./site";

type PageSeo = {
  /** ชื่อหน้า (จะต่อท้ายด้วย "| DU DEE POWER" อัตโนมัติจาก title template) */
  title: string;
  description: string;
  /** path ของหน้า เช่น "/services/electrical" — ใช้ทำ canonical และ og:url */
  path: string;
  keywords?: string[];
  /** รูปประจำหน้าสำหรับแชร์โซเชียล (ถ้าไม่ระบุจะใช้รูป OG หลักของเว็บ) */
  image?: { url: string; alt: string };
};

/** สร้าง metadata มาตรฐานของแต่ละหน้า: title, description, canonical, Open Graph, Twitter */
export function buildMetadata({ title, description, path, keywords, image }: PageSeo): Metadata {
  // ถ้าหน้านี้ไม่มีรูปเฉพาะ ใช้รูป OG หลัก (src/app/opengraph-image.tsx) — ต้องใส่เอง
  // เพราะเมื่อหน้าย่อยกำหนด openGraph เอง Next จะไม่สืบทอดรูปจาก root ให้
  const images = image
    ? [{ url: image.url, alt: image.alt }]
    : [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteConfig.title }];
  return {
    title,
    description,
    keywords: keywords ? [...keywords, ...siteConfig.keywords.slice(0, 6)] : undefined,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url: path,
      title: `${title} | ${siteConfig.name}`,
      description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      ...(images ? { images: images.map((i) => i.url) } : {}),
    },
  };
}

const abs = (path: string) => `${siteConfig.url}${path}`;

export const businessId = `${siteConfig.url}/#business`;
export const websiteId = `${siteConfig.url}/#website`;

/** ข้อมูลธุรกิจท้องถิ่น (Local SEO) — แสดงใน Google Search / Maps */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Electrician", "HomeAndConstructionBusiness"],
    "@id": businessId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.alternateName,
    slogan: siteConfig.slogan,
    foundingDate: siteConfig.foundingDate,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: abs(siteConfig.logo),
    image: [abs("/opengraph-image"), abs("/projects/pole-top-pqm-zero-export/01.jpg"), abs(siteConfig.logo)],
    telephone: siteConfig.phone,
    email: siteConfig.email,
    currenciesAccepted: "THB",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: `${siteConfig.address.subDistrict} ${siteConfig.address.district}`,
      addressRegion: siteConfig.address.province,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    openingHoursSpecification: siteConfig.openingHours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        contactType: "customer service",
        areaServed: "TH",
        availableLanguage: ["th", "en"],
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "emergency",
        areaServed: "TH",
        availableLanguage: ["th"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
      },
    ],
    sameAs: [siteConfig.social.facebook],
    knowsAbout: [
      "ระบบไฟฟ้าแรงสูงและแรงต่ำ",
      "ออกแบบระบบไฟฟ้า",
      "ตู้ MDB",
      "ระบบกราวด์และระบบป้องกันฟ้าผ่า",
      "โซลาร์เซลล์",
      "EV Charger",
      "ออกแบบและก่อสร้างอาคาร",
      "รีโนเวทบ้าน",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "บริการของ DU DEE POWER",
      itemListElement: serviceContent.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name,
          description: s.lead,
          url: abs(`/services/${s.slug}`),
        },
      })),
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: siteConfig.url,
    name: siteConfig.name,
    alternateName: siteConfig.alternateName,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: { "@id": businessId },
  };
}

/** Breadcrumb สำหรับ Google (หน้าแรกถูกใส่ให้อัตโนมัติ) */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  const all = [{ name: "หน้าแรก", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? siteConfig.url : abs(item.path),
    })),
  };
}

/** ข้อมูลบริการแต่ละหน้า */
export function serviceJsonLd(s: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  image: string;
  offers?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(s.path)}#service`,
    name: s.name,
    serviceType: s.serviceType,
    description: s.description,
    url: abs(s.path),
    image: abs(s.image),
    provider: { "@id": businessId },
    areaServed: siteConfig.areaServed.map((name) => ({ "@type": "AdministrativeArea", name })),
    ...(s.offers
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: s.name,
            itemListElement: s.offers.map((name) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name },
            })),
          },
        }
      : {}),
  };
}

/** รายการผลงาน (portfolio) */
export function projectListJsonLd(
  name: string,
  path: string,
  projects: { title: string; description: string; image: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: abs(path),
    numberOfItems: projects.length,
    itemListElement: projects.map((p, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: abs(p.url),
      item: {
        "@type": "CreativeWork",
        name: p.title,
        description: p.description,
        image: abs(p.image),
        url: abs(p.url),
        creator: { "@id": businessId },
      },
    })),
  };
}

/** ผลงานหนึ่งโครงการ */
export function projectJsonLd(p: {
  title: string;
  alternateName: string;
  description: string;
  path: string;
  images: string[];
  year: number;
  province?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${abs(p.path)}#project`,
    name: p.title,
    alternateName: p.alternateName,
    description: p.description,
    url: abs(p.path),
    image: p.images.map(abs),
    dateCreated: String(p.year),
    inLanguage: siteConfig.language,
    creator: { "@id": businessId },
    ...(p.province ? { locationCreated: { "@type": "Place", name: p.province } } : {}),
  };
}

/** คำถามที่พบบ่อย */
export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** หน้าติดต่อ */
export function contactPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: `ติดต่อ ${siteConfig.name}`,
    url: abs("/contact"),
    inLanguage: siteConfig.language,
    about: { "@id": businessId },
    description: `ติดต่อ ${siteConfig.name} โทร ${siteConfig.phoneDisplay} อีเมล ${siteConfig.email} ที่อยู่ ${fullAddress}`,
  };
}

/** หน้าเกี่ยวกับเรา */
export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: `เกี่ยวกับ ${siteConfig.name}`,
    url: abs("/about"),
    inLanguage: siteConfig.language,
    about: { "@id": businessId },
  };
}
