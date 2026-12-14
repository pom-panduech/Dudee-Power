import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Clock,
  HardHat,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Siren,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";
import { CtaBanner, FaqSection, ProcessSection, SectionHeading } from "@/components/ui";
import { generalFaqs, generalProcess, serviceContent } from "@/content/services";
import { getProject, projectCover, projectHref, projectImage, provincesWithProjects, totalProjects } from "@/content/portfolio";
import { getHeroSlides } from "@/lib/hero";
import { fullAddress, googleMapsUrl, siteConfig } from "@/lib/site";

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

// ตัวเลขจาก Company Profile 2026 (คำนวณจากข้อมูลผลงานจริง)
const stats = [
  { value: String(totalProjects), unit: "โครงการ", label: "ผลงานอ้างอิง (Project References)" },
  { value: String(serviceContent.length), unit: "กลุ่มงาน", label: "ไฟฟ้า · เครื่องกล · โซลาร์ · โยธา" },
  { value: String(provincesWithProjects.length), unit: "จังหวัด", label: "พื้นที่ที่มีผลงานทั่วประเทศ" },
  { value: "24", unit: "ชม.", label: "บริการฉุกเฉินด้านไฟฟ้า" },
];

const reasons = [
  { icon: HardHat, title: "ทีมวิศวกรไฟฟ้า", text: "ออกแบบและควบคุมงานโดยวิศวกร ประสบการณ์มากกว่า 10 ปี ทั้งงานบ้านและงานโครงการขนาดใหญ่" },
  { icon: ShieldCheck, title: "มาตรฐานความปลอดภัย", text: "ติดตั้งตามหลักวิศวกรรม ใช้อุปกรณ์มาตรฐาน ตรวจสอบได้ทุกขั้นตอน" },
  { icon: Handshake, title: "ไม่ทิ้งงาน", text: "ใส่ใจทุกขั้นตอน รับผิดชอบต่อทุกคำสัญญา ส่งมอบงานตามแผนที่ตกลงกัน" },
  { icon: Siren, title: "ฉุกเฉิน 24 ชั่วโมง", text: "ไฟดับ ไฟช็อต เบรกเกอร์ตัดบ่อย ติดต่อทีมงานได้ตลอด 24 ชั่วโมง" },
];

const provinces = ["กรุงเทพมหานคร", "นนทบุรี", "ปทุมธานี", "สมุทรปราการ"];

// ผลงานเด่นสำหรับหน้าแรก (หมวด, slug ผลงาน) — ตัวแรกแสดงเป็นรูปใหญ่
const showcase = (
  [
    ["electrical", "lv-system-mrt-orange-line"],
    ["solar-cell", "solar-27kwp-mini-big-c"],
    ["electrical", "grounding-22kv-substation"],
    ["construction", "u-park-commercial-design"],
    ["electrical", "ev-charging-station"],
  ] as const
).flatMap(([c, p]) => {
  const found = getProject(c, p);
  return found ? [{ ...found.project, image: projectCover(found.project), href: projectHref(c, p) }] : [];
});

export default function Home() {
  const slides = getHeroSlides();
  return (
    <>
      {/* ───────── Hero: บล็อกน้ำเงินทึบ + ภาพงานจริง ───────── */}
      <section className="grid bg-brand-700 lg:min-h-[640px] lg:grid-cols-2">
        <div className="relative isolate flex items-center overflow-hidden px-5 py-16 sm:px-6 md:py-20 lg:py-24 lg:pr-16 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          <div className="bg-hatch absolute inset-0 -z-10" />
          <div className="animate-fade-up w-full max-w-xl">
            <span className="eyebrow text-accent-300">Engineering Design &amp; Construction</span>
            <h1 className="mt-5 text-white">
              <span className="block font-display text-lg font-semibold tracking-[0.2em] text-brand-200">DU DEE POWER</span>
              {/* แต่ละวลีเป็น inline-block เพื่อไม่ให้ตัดคำไทยกลางคำ */}
              <span className="mt-3 block text-4xl leading-[1.2] font-semibold md:text-5xl lg:text-[3.4rem]">
                <span className="inline-block">งานระบบไฟฟ้า</span> <span className="inline-block">เครื่องกล</span>{" "}
                <span className="inline-block">โซลาร์เซลล์</span> <span className="inline-block">และงานโยธา</span>
              </span>
              <span className="mt-5 block border-l-4 border-accent-400 pl-4 text-2xl font-medium text-brand-100 md:text-3xl">
                <span className="inline-block">ออกแบบและติดตั้ง</span> <span className="inline-block">ครบจบในทีมเดียว</span>
              </span>
            </h1>
            <p className="mt-7 text-lg leading-relaxed text-brand-100/90">
              บริษัทออกแบบและก่อสร้างทางวิศวกรรม ให้บริการโรงงานอุตสาหกรรม โรงพยาบาล ห้างสรรพสินค้า สายการผลิต
              และบ้านพักอาศัย มุ่งเน้นคุณภาพและราคาที่เข้าถึงได้ เพื่อความคุ้มค่าสูงสุดของลูกค้า
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-white px-7 py-4 text-lg">
                ขอใบเสนอราคา <ArrowRight className="h-5 w-5" aria-hidden />
              </Link>
              <a href={`tel:${siteConfig.phone}`} className="btn-outline-light px-7 py-4 text-lg">
                <Phone className="h-5 w-5" aria-hidden /> {siteConfig.phoneDisplay}
              </a>
            </div>
            <ul className="mt-9 grid gap-3 border-t border-white/15 pt-7 text-[15px] text-brand-100 sm:grid-cols-3">
              {["ควบคุมงานโดยวิศวกร", "สำรวจหน้างานก่อนเสนอราคา", "ไม่ทิ้งงาน"].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 shrink-0 text-accent-300" aria-hidden /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-0">
          {/* รูปสไลด์: วางไฟล์รูปไว้ที่ public/hero/ (ดูวิธีใช้ใน src/lib/hero.ts) */}
          <HeroSlider slides={slides}>
          <a
            href={`tel:${siteConfig.phone}`}
            className="absolute bottom-0 left-0 z-10 flex items-center gap-4 bg-white py-4 pr-6 pl-4 transition-colors hover:bg-brand-50 sm:py-5 sm:pr-8 sm:pl-5"
          >
            <span className="grid h-12 w-12 place-items-center bg-red-600 text-white">
              <Siren className="h-6 w-6" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-sm text-slate-500">ไฟดับ ไฟช็อต ฉุกเฉิน 24 ชม.</span>
              <span className="block font-display text-xl font-semibold text-slate-900">{siteConfig.phoneDisplay}</span>
            </span>
          </a>
          </HeroSlider>
        </div>
      </section>

      {/* ───────── Stats bar ───────── */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-1 border-slate-200 py-8 md:py-10 ${i % 2 === 1 ? "border-l pl-5 md:pl-8" : "pr-4"} ${
                i > 1 ? "border-t lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="text-sm text-slate-500 md:text-[15px]">{s.label}</dt>
              <dd className="font-display text-slate-900">
                <span className="text-4xl font-semibold text-brand-700 md:text-5xl">{s.value}</span>
                <span className="ml-2 text-lg font-medium">{s.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ───────── Services ───────── */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="บริการของเรา"
              title="งานวิศวกรรมไฟฟ้า เครื่องกล และโยธา ครบจบในทีมเดียว"
              description="ดูแลตั้งแต่ออกแบบ ติดตั้ง จนถึงทดสอบและส่งมอบ โดยทีมวิศวกรและช่างผู้ชำนาญงาน สำหรับโรงงาน อาคาร และบ้านพักอาศัย"
            />
            <Link href="/services" className="btn-outline mb-12 shrink-0 self-start md:self-auto">
              บริการทั้งหมด <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {serviceContent.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group relative flex flex-col bg-white">
                <span className="absolute inset-x-0 top-0 z-10 h-[3px] origin-left scale-x-0 bg-brand-600 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="relative aspect-[16/11] overflow-hidden">
                  <Image
                    src={s.heroImage}
                    alt={s.h1}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center bg-brand-600 text-white">
                      <s.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-6 text-xs font-semibold tracking-wide text-brand-600 uppercase">{s.nameEn}</p>
                  <h3 className="mt-1 text-xl font-semibold transition-colors group-hover:text-brand-700">{s.name}</h3>
                  <ul className="mt-4 flex-1 space-y-2 text-[15px] text-slate-600">
                    {s.cardBullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-brand-500" aria-hidden /> {b}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-7 inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand-700">
                    ดูรายละเอียด <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Why us ───────── */}
      <section className="section bg-slate-50">
        <div className="container-page grid items-center gap-16 lg:grid-cols-2">
          <div className="relative pr-6 pb-6 sm:pr-10 sm:pb-10">
            <div aria-hidden className="absolute top-6 left-6 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)] bg-brand-600 sm:top-10 sm:left-10 sm:h-[calc(100%-2.5rem)] sm:w-[calc(100%-2.5rem)]" />
            <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image src={projectImage("grounding-22kv-substation", 6)} alt="ทีมงาน DU DEE POWER ติดตั้งระบบกราวด์สถานีไฟฟ้าย่อย 22 kV" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute top-0 left-0 border-b-4 border-brand-600 bg-white p-6 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)]">
              <p className="font-display text-5xl font-semibold text-brand-700">10+</p>
              <p className="mt-1 text-sm text-slate-600">ปีประสบการณ์<br />ด้านวิศวกรรมไฟฟ้า</p>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="ทำไมต้อง DU DEE POWER"
              title="งานมาตรฐานวิศวกรรม ที่คุณวางใจได้"
              description="เราไม่ได้เป็นแค่ผู้รับเหมา แต่เป็นที่ปรึกษาที่ใส่ใจทุกรายละเอียด ตั้งแต่การออกแบบจนถึงวันส่งมอบงาน"
            />
            <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
              {reasons.map((r) => (
                <div key={r.title} className="bg-white p-6">
                  <r.icon className="h-7 w-7 text-brand-600" aria-hidden />
                  <h3 className="mt-4 text-lg font-semibold">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{r.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Process ───────── */}
      <ProcessSection steps={generalProcess} />

      {/* ───────── Showcase ───────── */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="ผลงานของเรา"
              title="ผลงานที่ผ่านมา"
              description={`ตัวอย่างจาก ${totalProjects} โครงการอ้างอิง ตั้งแต่บ้านพักอาศัย ร้านค้า โรงงาน จนถึงโครงการรถไฟฟ้า`}
            />
            <Link href="/portfolio" className="btn-outline mb-12 shrink-0 self-start md:self-auto">
              ดูผลงานทั้งหมด <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
          <div className="grid auto-rows-[220px] gap-3 md:auto-rows-[250px] md:grid-cols-4">
            {showcase.map((p, i) => (
              <Link
                key={p.image}
                href={p.href}
                className={`group relative overflow-hidden bg-slate-100 ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}
              >
                <Image
                  src={p.image}
                  alt={`${p.title} - ${p.description}`}
                  fill
                  sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-0 left-0 bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white">{p.tag}</span>
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-slate-950/85 to-transparent p-5 pt-16">
                  <p className={`font-display font-semibold text-white ${i === 0 ? "text-2xl" : "text-lg"}`}>{p.title}</p>
                  <span className="grid h-9 w-9 shrink-0 place-items-center bg-white text-brand-700 opacity-0 transition-opacity group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── Service area ───────── */}
      <section className="section border-t border-slate-200 bg-slate-50">
        <div className="container-page grid items-stretch gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="พื้นที่ให้บริการ"
              title="ให้บริการกรุงเทพฯ และจังหวัดใกล้เคียง"
              description="สำนักงานตั้งอยู่ที่เขตหนองจอก กรุงเทพฯ ทีมงานพร้อมเข้าสำรวจหน้างานใน 4 จังหวัด"
            />
            <ul className="grid grid-cols-2 gap-px border border-slate-200 bg-slate-200">
              {provinces.map((p, i) => (
                <li key={p} className="flex items-center gap-4 bg-white p-5">
                  <span className="font-display text-sm font-semibold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display font-semibold text-slate-900">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 text-slate-600">
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-brand-700">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> {fullAddress}
              </a>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> จันทร์–ศุกร์ 08:30–17:30 · เสาร์ 09:00–12:00
              </p>
            </div>
          </div>
          <div className="flex min-h-[380px] border border-slate-200 bg-white p-2">
            <iframe
              title="แผนที่ DU DEE POWER"
              src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`}
              className="min-h-[360px] w-full flex-1"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* ───────── FAQ ───────── */}
      <FaqSection faqs={generalFaqs} />

      {/* ───────── CTA ───────── */}
      <CtaBanner />
    </>
  );
}
