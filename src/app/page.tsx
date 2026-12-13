import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: siteConfig.title },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

const highlights = [
  {
    href: "/services/electrical",
    portfolio: "/portfolio/electrical",
    title: "รับติดตั้งระบบไฟฟ้า บ้าน อาคาร และโรงงาน",
    description:
      "เดินสายไฟใหม่ เปลี่ยนสายไฟเก่า ติดตั้งตู้ไฟ (Consumer Unit / MDB) เบรกเกอร์ และระบบแสงสว่าง โดยทีมวิศวกรไฟฟ้า ได้มาตรฐานความปลอดภัย ตรวจสอบได้ทุกขั้นตอน",
    image: "/electrical1.jpg",
    alt: "ทีมช่าง DU DEE POWER ติดตั้งระบบไฟฟ้าและตู้ควบคุมไฟฟ้า",
    reverse: false,
  },
  {
    href: "/services/construction",
    portfolio: "/portfolio/construction",
    title: "รับเหมาต่อเติมบ้าน ทำรั้ว และกำแพงกันดิน",
    description:
      "ต่อเติมบ้านพักอาศัย ก่อสร้างรั้วคอนกรีตเสริมเหล็ก และกำแพงกันดิน ควบคุมงานโดยวิศวกร งานแข็งแรง เรียบร้อย ตรงตามแบบและงบประมาณ",
    image: "/construction1.jpg",
    alt: "งานก่อสร้างรั้วคอนกรีตและกำแพงกันดินโดย DU DEE POWER",
    reverse: true,
  },
  {
    href: "/services/solarcell",
    portfolio: "/portfolio/solar-cell",
    title: "ติดตั้งโซล่าเซลล์บ้าน On-Grid / Hybrid",
    description:
      "ติดตั้งแผงโซลาร์เซลล์และอินเวอร์เตอร์สำหรับบ้านและธุรกิจ ทั้งระบบ On-Grid, Off-Grid และ Hybrid พร้อมดำเนินการขออนุญาตเชื่อมต่อกับการไฟฟ้า ช่วยลดค่าไฟได้จริง",
    image: "/solar1.jpg",
    alt: "ติดตั้งแผงโซล่าเซลล์บนหลังคาบ้านโดย DU DEE POWER",
    reverse: false,
  },
];

const reasons = [
  { title: "ทีมวิศวกรไฟฟ้า", text: "ออกแบบและควบคุมงานโดยวิศวกร ประสบการณ์มากกว่า 10 ปี" },
  { title: "มาตรฐานความปลอดภัย", text: "ติดตั้งตามหลักวิศวกรรม ใช้อุปกรณ์มาตรฐาน ตรวจสอบได้" },
  { title: "ไม่ทิ้งงาน", text: "ใส่ใจทุกขั้นตอน ส่งมอบงานตรงเวลา รับผิดชอบต่อทุกคำสัญญา" },
  { title: "ฉุกเฉิน 24 ชั่วโมง", text: `ไฟดับ ไฟช็อต เบรกเกอร์ตัด โทร ${siteConfig.phoneDisplay}` },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      <Header />

      {/* Hero Section with Image */}
      <section className="relative h-screen min-h-[600px] w-full">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/hero-bg.jpg"
            alt="DU DEE POWER รับติดตั้งระบบไฟฟ้า ต่อเติมบ้าน และโซล่าเซลล์"
            fill
            className="object-cover w-full h-full brightness-125"
            preload
            fetchPriority="high"
            sizes="100vw"
          />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl p-8 md:p-12">
              <h1 className="mb-10 drop-shadow-lg">
                <span className="block text-5xl md:text-7xl font-black text-gray-900 tracking-tight mb-4">
                  DU DEE POWER
                </span>
                <span className="block text-xl md:text-3xl font-bold text-gray-900">
                  รับติดตั้งระบบไฟฟ้า ต่อเติมบ้าน และโซล่าเซลล์
                </span>
              </h1>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/contact" className="bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-600 hover:via-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-10 rounded-xl transition-all transform hover:scale-105 shadow-2xl text-lg">
                  ติดต่อเรา
                </Link>
                <Link href="/services" className="bg-white border-2 border-gray-300 text-gray-900 hover:bg-gray-50 font-bold py-4 px-10 rounded-xl transition-all transform hover:scale-105 shadow-2xl text-lg">
                  บริการ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro — ข้อความหลักสำหรับ SEO */}
        <section className="mt-20 text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            ช่างไฟฟ้าและผู้รับเหมาต่อเติมบ้าน ที่คุณไว้ใจได้
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            {siteConfig.legalName} ให้บริการ<strong>ติดตั้งระบบไฟฟ้า</strong> เดินสายไฟ ติดตั้งตู้ไฟ{" "}
            <strong>รับเหมาต่อเติมบ้าน</strong> ทำรั้ว กำแพงกันดิน และ<strong>ติดตั้งโซล่าเซลล์</strong>{" "}
            สำหรับบ้านพักอาศัย อาคาร และโรงงาน ในกรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ ดูแลโดยทีมวิศวกรไฟฟ้า
            งานมาตรฐาน ปลอดภัย ราคาเป็นธรรม
          </p>
        </section>

        {/* Services */}
        <div className="mt-20 space-y-32">
          {highlights.map((item) => (
            <section
              key={item.href}
              className={`flex flex-col-reverse ${item.reverse ? "lg:flex-row-reverse" : "lg:flex-row"} items-center gap-12`}
            >
              <div className="flex-1">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">{item.title}</h2>
                <p className="text-xl text-gray-600 mb-8">{item.description}</p>
                <div className="flex flex-wrap gap-4">
                  <Link href={item.href} className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                    รายละเอียดบริการ
                  </Link>
                  <Link href={item.portfolio} className="inline-block bg-white border-2 border-blue-200 text-blue-700 hover:bg-blue-50 font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg">
                    ดูผลงาน
                  </Link>
                </div>
              </div>
              <div className="flex-1">
                <div className="relative">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={600}
                    height={400}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className="rounded-2xl shadow-2xl"
                  />
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* Why us */}
        <section className="mt-32">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            ทำไมต้องเลือก DU DEE POWER
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div key={r.title} className="bg-white/90 p-6 rounded-2xl border border-gray-200 shadow-lg">
                <h3 className="text-xl font-bold text-blue-700 mb-2">{r.title}</h3>
                <p className="text-gray-600">{r.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 text-center bg-gradient-to-r from-blue-600 to-indigo-600 p-12 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold text-white mb-4">ปรึกษาและขอใบเสนอราคา</h2>
          <p className="text-white/90 text-lg mb-8">
            งานไฟฟ้า ต่อเติมบ้าน หรือโซล่าเซลล์ ติดต่อทีมงานของเราได้ทันที
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${siteConfig.phone}`} className="bg-white text-blue-700 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors">
              โทร {siteConfig.phoneDisplay}
            </a>
            <Link href="/contact" className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors">
              ช่องทางติดต่ออื่น
            </Link>
          </div>
        </section>
      </main>

      {/* Bottom spacing for scroll */}
      <div className="py-20"></div>
    </div>
  );
}
