/**
 * ข้อมูลกลางของเว็บไซต์ ใช้ร่วมกันทั้ง metadata, JSON-LD, sitemap, footer และหน้า contact
 * แก้ข้อมูลบริษัทที่ไฟล์นี้ที่เดียว แล้วทุกหน้าจะอัปเดตตาม
 */

function resolveSiteUrl(): string {
  // 1) ตั้งค่าเองผ่าน env (แนะนำ) เช่น NEXT_PUBLIC_SITE_URL=https://www.dudeepower.com
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // 2) ถ้า deploy บน Vercel จะใช้โดเมน production ของโปรเจกต์ให้อัตโนมัติ
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  // 3) ตอนพัฒนาในเครื่อง
  return "http://localhost:3000";
}

export const siteConfig = {
  url: resolveSiteUrl(),
  name: "DU DEE POWER",
  legalName: "บริษัท ดู ดี พาวเวอร์ จำกัด",
  alternateName: ["ดู ดี พาวเวอร์", "Dudee Power", "DUDEE POWER"],
  tagline: "รับติดตั้งระบบไฟฟ้า ต่อเติมบ้าน และโซล่าเซลล์",
  title: "DU DEE POWER | รับติดตั้งระบบไฟฟ้า ต่อเติมบ้าน โซล่าเซลล์ กรุงเทพฯ",
  description:
    "DU DEE POWER รับติดตั้งระบบไฟฟ้าบ้านและอาคาร เดินสายไฟ ติดตั้งตู้ไฟ รับเหมาต่อเติมบ้าน ทำรั้วและกำแพงกันดิน และติดตั้งโซล่าเซลล์ On-Grid / Hybrid โดยทีมวิศวกรไฟฟ้า งานมาตรฐาน ปลอดภัย กรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ",
  keywords: [
    "ช่างไฟฟ้า",
    "รับติดตั้งระบบไฟฟ้า",
    "เดินสายไฟบ้าน",
    "ติดตั้งตู้ไฟ",
    "ช่างไฟฟ้า หนองจอก",
    "ช่างไฟฟ้า กรุงเทพ",
    "ช่างไฟฟ้า นนทบุรี",
    "ช่างไฟฟ้า ปทุมธานี",
    "ช่างไฟฟ้า สมุทรปราการ",
    "ต่อเติมบ้าน สมุทรปราการ",
    "ติดตั้งโซล่าเซลล์ นนทบุรี",
    "ติดตั้งโซล่าเซลล์ ปทุมธานี",
    "รับเหมาต่อเติมบ้าน",
    "ต่อเติมบ้าน",
    "ทำรั้วบ้าน",
    "กำแพงกันดิน",
    "ติดตั้งโซล่าเซลล์",
    "โซล่าเซลล์บ้าน",
    "โซลาร์เซลล์ On-Grid",
    "โซลาร์เซลล์ Hybrid",
    "ออกแบบระบบไฟฟ้า",
    "เขียนแบบไฟฟ้า AutoCAD",
    "DU DEE POWER",
    "ดู ดี พาวเวอร์",
  ],
  locale: "th_TH",
  language: "th",
  logo: "/logo.jpg",
  phone: "+66873610569",
  phoneDisplay: "087-361-0569",
  email: "dudeepower@outlook.com",
  address: {
    streetAddress: "36/1 ถนนสังฆสันติสุข หมู่ที่ 5",
    subDistrict: "แขวงกระทุ่มราย",
    district: "เขตหนองจอก",
    province: "กรุงเทพมหานคร",
    postalCode: "10530",
    country: "TH",
  },
  /** พื้นที่ให้บริการ ใช้ใน JSON-LD (areaServed) — แก้ให้ตรงกับพื้นที่ที่รับงานจริง */
  areaServed: [
    "กรุงเทพมหานคร",
    "นนทบุรี",
    "ปทุมธานี",
    "สมุทรปราการ",
  ],
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:30" },
    { days: ["Saturday"], opens: "09:00", closes: "12:00" },
  ],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61584888801917",
  },
} as const;

export const fullAddress = `${siteConfig.address.streetAddress} ${siteConfig.address.subDistrict} ${siteConfig.address.district} ${siteConfig.address.province} ${siteConfig.address.postalCode}`;

export const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${siteConfig.address.streetAddress} ${siteConfig.address.subDistrict} ${siteConfig.address.district} ${siteConfig.address.province}`
)}`;

/** บริการหลัก — ใช้ทั้งเมนู footer, หน้า services และ JSON-LD OfferCatalog */
export const services = [
  {
    slug: "electrical",
    href: "/services/electrical",
    name: "ติดตั้งระบบไฟฟ้า",
    shortDescription: "เดินสายไฟ ติดตั้งตู้ไฟ ระบบแสงสว่าง สำหรับบ้าน อาคาร และโรงงาน",
    serviceType: "Electrical installation",
    image: "/electrical1.jpg",
  },
  {
    slug: "construction",
    href: "/services/construction",
    name: "รับเหมาต่อเติมบ้านและทำรั้ว",
    shortDescription: "ต่อเติมบ้านพักอาศัย ทำรั้วคอนกรีต และกำแพงกันดิน",
    serviceType: "Home extension and renovation",
    image: "/construction1.jpg",
  },
  {
    slug: "solarcell",
    href: "/services/solarcell",
    name: "ติดตั้งโซล่าเซลล์",
    shortDescription: "ติดตั้งโซลาร์เซลล์ On-Grid / Off-Grid / Hybrid พร้อมขออนุญาตการไฟฟ้า",
    serviceType: "Solar panel installation",
    image: "/solar3.jpg",
  },
  {
    slug: "drawing",
    href: "/services/drawing",
    name: "ออกแบบและเขียนแบบระบบไฟฟ้า",
    shortDescription: "ออกแบบระบบไฟฟ้า คำนวณโหลด เขียนแบบด้วย AutoCAD",
    serviceType: "Electrical design and drafting",
    image: "/service2.jpg",
  },
] as const;

export const portfolioCategories = [
  { href: "/portfolio/electrical", name: "ผลงานระบบไฟฟ้า" },
  { href: "/portfolio/construction", name: "ผลงานต่อเติมบ้านและงานก่อสร้าง" },
  { href: "/portfolio/solar-cell", name: "ผลงานติดตั้งโซล่าเซลล์" },
] as const;
