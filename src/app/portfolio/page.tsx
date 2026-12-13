import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "ผลงานของเรา - ระบบไฟฟ้า ต่อเติมบ้าน โซล่าเซลล์",
  description:
    "รวมผลงานของ DU DEE POWER: งานติดตั้งระบบไฟฟ้า งานต่อเติมบ้าน รั้วและกำแพงกันดิน และงานติดตั้งโซล่าเซลล์ บ้านพักอาศัย อาคาร และโรงงาน",
  path: "/portfolio",
  keywords: ["ผลงานช่างไฟฟ้า", "ผลงานต่อเติมบ้าน", "ผลงานติดตั้งโซล่าเซลล์"],
});

const categories = [
  {
    href: "/portfolio/electrical",
    image: "/electrical1.jpg",
    title: "ระบบไฟฟ้า",
    description: "ติดตั้งงานระบบไฟฟ้าทั่วไป บ้านเรือน อาคาร โรงงาน",
    alt: "ผลงานติดตั้งระบบไฟฟ้าโดย DU DEE POWER",
  },
  {
    href: "/portfolio/construction",
    image: "/construction1.jpg",
    title: "ต่อเติมบ้านและงานก่อสร้าง",
    description: "รั้ว กำแพงกันดิน และงานต่อเติมบ้านพักอาศัย",
    alt: "ผลงานก่อสร้างรั้วและกำแพงกันดินโดย DU DEE POWER",
  },
  {
    href: "/portfolio/solar-cell",
    image: "/solar1.jpg",
    title: "โซล่าเซลล์ (Solar Cell)",
    description: "ติดตั้งระบบพลังงานแสงอาทิตย์ On-Grid และ Hybrid",
    alt: "ผลงานติดตั้งโซล่าเซลล์โดย DU DEE POWER",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-16">
      <Header />

      {/* Portfolio Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs items={[{ name: "ผลงานของเรา", path: "/portfolio" }]} />
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            ผลงานของเรา
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            ผลงานที่ผ่านมาของ DU DEE POWER ทั้งงานติดตั้งระบบไฟฟ้า งานต่อเติมบ้านและก่อสร้าง และงานติดตั้งโซล่าเซลล์
          </p>
        </div>

        {/* Portfolio Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {categories.map((c) => (
            <Link key={c.href} href={c.href} className="group">
              <div className="h-full bg-white/80 backdrop-blur-sm p-8 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="relative h-48 mb-4">
                  <Image
                    src={c.image}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover rounded-lg"
                  />
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">{c.title}</h2>
                <p className="text-gray-600 text-sm mb-4">{c.description}</p>
                <div className="text-blue-600 font-medium text-sm">ดูรายละเอียดเพิ่มเติม →</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
