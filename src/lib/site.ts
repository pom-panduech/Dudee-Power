/**
 * ข้อมูลกลางของเว็บไซต์ ใช้ร่วมกันทั้ง metadata, JSON-LD, sitemap, footer และหน้า contact
 * แก้ข้อมูลบริษัทที่ไฟล์นี้ที่เดียว แล้วทุกหน้าจะอัปเดตตาม
 * (รายการบริการอยู่ที่ src/content/services.ts และผลงานอยู่ที่ src/content/portfolio.ts)
 */

function resolveSiteUrl(): string {
  // 1) ถ้าตั้ง NEXT_PUBLIC_SITE_URL ไว้ ใช้ค่านั้นก่อน (เผื่อย้ายโดเมน)
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  // 2) ตอนรัน npm run dev ในเครื่อง
  if (process.env.NODE_ENV === "development") return "http://localhost:3000";
  // 3) โดเมนจริงของเว็บ
  return "https://www.dudeepower.com";
}

export const siteConfig = {
  url: resolveSiteUrl(),
  name: "DU DEE POWER",
  legalName: "บริษัท ดู ดี พาวเวอร์ จำกัด",
  legalNameEn: "Du Dee Power Co., Ltd.",
  alternateName: ["ดู ดี พาวเวอร์", "Dudee Power", "DUDEE POWER", "Du Dee Power Co., Ltd."],
  slogan: "The Next Design & Deploy",
  tagline: "ออกแบบและติดตั้งงานระบบไฟฟ้า เครื่องกล โซลาร์เซลล์ และงานโยธา",
  title: "DU DEE POWER | รับติดตั้งระบบไฟฟ้า เครื่องกล โซลาร์เซลล์ และงานก่อสร้าง",
  description:
    "DU DEE POWER รับออกแบบติดตั้งระบบไฟฟ้าแรงสูง/แรงต่ำ ตู้ MDB ระบบกราวด์ ปั๊มน้ำ โซลาร์เซลล์ EV Charger และงานก่อสร้าง ต่อเติม รีโนเวทบ้าน สำหรับบ้าน อาคาร และโรงงาน",
  keywords: [
    "ช่างไฟฟ้า",
    "รับติดตั้งระบบไฟฟ้า",
    "ออกแบบระบบไฟฟ้า",
    "ระบบไฟฟ้าแรงสูง 22 kV",
    "ติดตั้งตู้ MDB",
    "ระบบกราวด์",
    "ช่างไฟฟ้า หนองจอก",
    "ช่างไฟฟ้า กรุงเทพ",
    "ติดตั้งโซลาร์เซลล์",
    "ติดตั้งโซล่าเซลล์",
    "Solar Rooftop",
    "โซลาร์เซลล์ Hybrid",
    "Zero Export",
    "ติดตั้ง EV Charger",
    "รับเหมาต่อเติมบ้าน",
    "รีโนเวทบ้าน",
    "ออกแบบบ้าน",
    "หลังคาเมทัลชีต",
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
  /** ข้อมูลบริษัทจาก Company Profile 2026 */
  foundingDate: "2025-08-19",
  foundingDateDisplay: "19 ส.ค. 2568",
  registeredCapital: "1 ล้านบาท",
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
