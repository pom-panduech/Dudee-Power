import fs from "node:fs";
import path from "node:path";
import { projectImage } from "@/content/portfolio";

export type HeroSlide = { src: string; alt: string };

/**
 * รูปสไลด์หน้าแรก — วางไฟล์รูปไว้ที่ public/hero/ แล้วเว็บจะดึงมาเองทั้งหมด (ไม่ต้องแก้โค้ด)
 *
 * - เรียงตามชื่อไฟล์ เช่น 01-xxx.jpg, 02-xxx.jpg (ตั้งชื่อขึ้นต้นด้วยตัวเลขเพื่อกำหนดลำดับ)
 * - ชื่อไฟล์ใช้เป็นคำอธิบายรูป (alt) ด้วย เช่น "02-ติดตั้งโซลาร์เซลล์บ้าน.jpg" → "ติดตั้งโซลาร์เซลล์บ้าน"
 * - รองรับ .jpg .jpeg .png .webp .avif — แนะนำรูปแนวนอน กว้างอย่างน้อย 1600px
 * - ถ้าโฟลเดอร์ว่าง จะใช้รูปผลงานสำรองด้านล่างแทน
 *
 * หน้าแรกเป็นหน้า static: ตอน dev รีเฟรชก็เห็นรูปใหม่ ส่วนเว็บจริงต้อง build / deploy ใหม่หลังเพิ่มรูป
 */
const HERO_DIR = path.join(process.cwd(), "public", "hero");
const IMAGE_EXT = /\.(jpe?g|png|webp|avif)$/i;

const fallbackSlides: HeroSlide[] = [
  { src: projectImage("pole-top-pqm-zero-export", 1), alt: "ติดตั้งอุปกรณ์หัวเสา 22 kV" },
  { src: projectImage("solar-10kw-rooftop", 1), alt: "ระบบโซลาร์เซลล์บนดาดฟ้าอาคาร" },
  { src: projectImage("solar-rooftop-om", 2), alt: "ซ่อมบำรุงระบบโซลาร์รูฟท็อป" },
  { src: projectImage("mdb-relocation", 1), alt: "ย้ายตู้ MDB ด้วยเครนขนาดเล็ก" },
  { src: projectImage("u-park-commercial-design", 1), alt: "ออกแบบอาคารพาณิชย์ ยูปาร์ค" },
];

function altFromFileName(file: string): string {
  const name = path
    .parse(file)
    .name.replace(/^\d+[\s._-]*/, "")
    .replace(/[_-]+/g, " ")
    .trim();
  return name || "ผลงาน DU DEE POWER";
}

export function getHeroSlides(): HeroSlide[] {
  let files: string[] = [];
  try {
    files = fs
      .readdirSync(HERO_DIR)
      .filter((f) => IMAGE_EXT.test(f))
      .sort((a, b) => a.localeCompare(b, "th", { numeric: true }));
  } catch {
    // ไม่มีโฟลเดอร์ public/hero — ใช้รูปสำรอง
  }
  if (files.length === 0) return fallbackSlides;
  return files.map((f) => ({ src: `/hero/${encodeURIComponent(f)}`, alt: altFromFileName(f) }));
}
