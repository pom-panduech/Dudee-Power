import type { Metadata } from "next";
import { ArrowUpRight, CircleCheck, Clock, Mail, MapPin, Phone, Siren } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { FacebookIcon, PageHero } from "@/components/ui";
import { buildMetadata, contactPageJsonLd } from "@/lib/seo";
import { fullAddress, googleMapsUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "ติดต่อเรา - โทร 087-361-0569",
  description:
    "ติดต่อ DU DEE POWER ช่างไฟฟ้า รับเหมาต่อเติมบ้าน และติดตั้งโซล่าเซลล์ โทร 087-361-0569 อีเมล dudeepower@outlook.com ที่ตั้ง เขตหนองจอก กรุงเทพฯ บริการฉุกเฉินด้านไฟฟ้า 24 ชั่วโมง",
  path: "/contact",
  keywords: ["ติดต่อช่างไฟฟ้า", "ช่างไฟฟ้าฉุกเฉิน 24 ชั่วโมง", "ช่างไฟฟ้า หนองจอก"],
});

const channels = [
  {
    icon: Phone,
    label: "โทรศัพท์",
    value: siteConfig.phoneDisplay,
    note: "ตอบเร็วที่สุด",
    href: `tel:${siteConfig.phone}`,
    highlight: true,
  },
  { icon: Mail, label: "อีเมล", value: siteConfig.email, note: "ส่งแบบหรือรูปหน้างานได้", href: `mailto:${siteConfig.email}` },
  { icon: FacebookIcon, label: "Facebook", value: "DU DEE POWER", note: "ทักแชทผ่าน Messenger", href: siteConfig.social.facebook, external: true },
  { icon: MapPin, label: "สำนักงาน", value: "เขตหนองจอก กรุงเทพฯ", note: "ดูเส้นทางบน Google Maps", href: googleMapsUrl, external: true },
];

const prepare = [
  "ประเภทงาน เช่น เดินสายไฟ ต่อเติมบ้าน หรือติดตั้งโซล่าเซลล์",
  "ที่ตั้งหน้างาน (เขต / อำเภอ / จังหวัด)",
  "รูปถ่ายหน้างาน ตู้ไฟเดิม หรือบิลค่าไฟ (งานโซล่าเซลล์)",
  "แบบบ้านหรือแบบอาคาร (ถ้ามี)",
  "ช่วงเวลาที่สะดวกให้ทีมงานเข้าสำรวจ",
];

export default function Contact() {
  return (
    <>
      <JsonLd data={contactPageJsonLd()} />
      <PageHero
        eyebrow="ติดต่อเรา"
        title="ปรึกษาทีมวิศวกรของเราได้เลย"
        description="งานไฟฟ้า ต่อเติมบ้าน หรือโซล่าเซลล์ แจ้งรายละเอียดเบื้องต้น ทีมงานจะติดต่อกลับเพื่อนัดสำรวจหน้างานและเสนอราคา"
        image="/electrical6.jpg"
        crumbs={[{ name: "ติดต่อเรา", path: "/contact" }]}
      />

      {/* Channels */}
      <section className="section pt-12 md:pt-16">
        <div className="container-page">
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`group flex flex-col p-7 transition-colors duration-300 ${
                  c.highlight ? "bg-brand-600 text-white hover:bg-brand-700" : "bg-white hover:bg-brand-50/50"
                }`}
              >
                <span className="flex items-center justify-between">
                  <span
                    className={`grid h-12 w-12 place-items-center ${
                      c.highlight ? "bg-white text-brand-700" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    <c.icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className={`h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${c.highlight ? "text-white/70" : "text-slate-400"}`} aria-hidden />
                </span>
                <span className={`mt-6 text-sm ${c.highlight ? "text-brand-100" : "text-slate-500"}`}>{c.label}</span>
                <span className={`mt-1 font-display text-lg font-semibold [overflow-wrap:anywhere] ${c.highlight ? "text-white" : "text-slate-900"}`}>{c.value}</span>
                <span className={`mt-2 text-sm ${c.highlight ? "text-brand-100" : "text-slate-500"}`}>{c.note}</span>
              </a>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Info */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-slate-200 p-7">
                <h2 className="flex items-center gap-3 text-xl font-semibold">
                  <Clock className="h-6 w-6 text-brand-600" aria-hidden /> เวลาทำการ
                </h2>
                <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200">
                  {[
                    ["จันทร์ – ศุกร์", "08:30 – 17:30"],
                    ["เสาร์", "09:00 – 12:00"],
                    ["อาทิตย์", "ปิดทำการ"],
                  ].map(([d, t]) => (
                    <div key={d} className="flex justify-between py-3">
                      <dt className="text-slate-600">{d}</dt>
                      <dd className="font-semibold text-slate-900">{t}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="border-l-4 border-red-800 bg-red-600 p-7 text-white">
                <h2 className="flex items-center gap-3 text-xl font-semibold text-white">
                  <Siren className="h-6 w-6" aria-hidden /> ฉุกเฉินด้านไฟฟ้า 24 ชั่วโมง
                </h2>
                <p className="mt-3 text-red-100">ไฟดับ ไฟช็อต เบรกเกอร์ตัดบ่อย หรือเหตุฉุกเฉินด้านระบบไฟฟ้า</p>
                <a href={`tel:${siteConfig.phone}`} className="btn mt-6 bg-white text-red-700 hover:bg-red-50">
                  <Phone className="h-5 w-5" aria-hidden /> {siteConfig.phoneDisplay}
                </a>
              </div>

              <div className="border border-slate-200 p-7">
                <h2 className="text-xl font-semibold">เตรียมข้อมูลนี้ไว้ ประเมินงานได้เร็วขึ้น</h2>
                <ul className="mt-5 space-y-3">
                  {prepare.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-slate-600">
                      <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map */}
            <div className="lg:col-span-7">
              <div className="flex h-full flex-col border border-slate-200 p-2">
                <iframe
                  title="แผนที่สำนักงาน DU DEE POWER"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`}
                  className="h-[420px] w-full lg:h-auto lg:min-h-[480px] lg:flex-1"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <address className="flex flex-col gap-4 p-5 not-italic sm:flex-row sm:items-center sm:justify-between">
                  <span className="flex items-start gap-3 text-slate-700">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    <span>
                      <span className="block font-semibold text-slate-900">{siteConfig.legalName}</span>
                      {fullAddress}
                    </span>
                  </span>
                  <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline shrink-0">
                    นำทาง <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                </address>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
