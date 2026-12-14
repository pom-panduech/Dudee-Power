import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Building2,
  Download,
  Eye,
  Factory,
  Handshake,
  Home,
  Hospital,
  Quote,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { serviceContent } from "@/content/services";
import { projectImage, totalProjects } from "@/content/portfolio";
import { aboutPageJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "เกี่ยวกับเรา - บริษัท ดู ดี พาวเวอร์ จำกัด",
  description:
    "รู้จัก DU DEE POWER บริษัทออกแบบและก่อสร้างทางวิศวกรรม ก่อตั้งปี 2568 ให้บริการงานระบบไฟฟ้า เครื่องกล โซลาร์เซลล์ EV Charger และงานโยธา แก่โรงงาน อาคาร และบ้านพักอาศัย",
  path: "/about",
  keywords: ["บริษัท ดู ดี พาวเวอร์", "Du Dee Power Co., Ltd.", "Company Profile", "บริษัทออกแบบและก่อสร้างทางวิศวกรรม"],
});

const facts = [
  { value: siteConfig.foundingDateDisplay, label: "วันที่ก่อตั้ง", en: "Date of Establishment" },
  { value: siteConfig.registeredCapital, label: "ทุนจดทะเบียน", en: "Registered Capital" },
  { value: `${totalProjects}`, label: "โครงการอ้างอิง", en: "Project References" },
  { value: `${serviceContent.length}`, label: "กลุ่มงานบริการ", en: "Service Lines" },
];

const weServe = [
  { icon: Factory, th: "โรงงานอุตสาหกรรม", en: "Industrial" },
  { icon: Hospital, th: "โรงพยาบาล", en: "Hospital" },
  { icon: ShoppingBag, th: "ห้างสรรพสินค้า", en: "Shopping Mall" },
  { icon: ShoppingCart, th: "ร้านค้าปลีก", en: "Department Store" },
  { icon: Workflow, th: "สายการผลิต", en: "Processing Line" },
  { icon: Home, th: "บ้านพักอาศัย", en: "Residential" },
];

const values = [
  { icon: Target, title: "ใส่ใจทุกขั้นตอน", text: "ทุกรายละเอียดมีความหมาย ตั้งแต่การสำรวจหน้างาน การออกแบบ ไปจนถึงการทดสอบและเก็บงานก่อนส่งมอบ" },
  { icon: Sparkles, title: "พัฒนาตนเองไม่หยุดยั้ง", text: "เรียนรู้เทคโนโลยีและมาตรฐานใหม่อยู่เสมอ ผสานนวัตกรรมและความยั่งยืนเข้ากับงานวิศวกรรม" },
  { icon: Handshake, title: "ไม่มีคำว่าทิ้งงาน", text: "รับผิดชอบต่อทุกคำมั่นสัญญา ทำงานจนจบและอยู่เคียงข้างลูกค้าหลังส่งมอบ" },
];

const organization = [
  { name: "Engineering Department", th: "ฝ่ายวิศวกรรม", units: ["Sale", "Engineering", "Construction"] },
  { name: "Administration Department", th: "ฝ่ายบริหาร", units: ["Accounting", "Purchasing", "Human Resources"] },
];

export default function About() {
  return (
    <>
      <JsonLd data={aboutPageJsonLd()} />
      <PageHero
        eyebrow="About Us · The Next Design &amp; Deploy"
        title="บริษัทออกแบบและก่อสร้างทางวิศวกรรม"
        description={`${siteConfig.legalName} (${siteConfig.legalNameEn}) ให้บริการงานวิศวกรรมไฟฟ้าและเครื่องกล โซลาร์เซลล์ และงานโยธา ครบจบในทีมเดียว`}
        image={projectImage("mdb-relocation", 5)}
        crumbs={[{ name: "เกี่ยวกับเรา", path: "/about" }]}
      />

      {/* Company overview */}
      <section className="section">
        <div className="container-page grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Company Overview" title="ภาพรวมบริษัท" />
            <div className="-mt-4 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                <strong className="font-semibold text-slate-900">{siteConfig.legalName}</strong> ดำเนินธุรกิจออกแบบและก่อสร้างทางวิศวกรรม
                ให้บริการแก่ภาคอุตสาหกรรม โรงพยาบาล ห้างสรรพสินค้า สายการผลิต และอื่น ๆ อีกมากมาย เราให้บริการออกแบบและติดตั้งโดยผู้เชี่ยวชาญ
                มุ่งเน้นคุณภาพและราคาที่เข้าถึงได้ เพื่อให้ลูกค้าได้รับความคุ้มค่าสูงสุด
              </p>
              <p lang="en" className="border-l-4 border-slate-200 pl-5 text-base text-slate-500">
                {siteConfig.legalNameEn} is an engineering design and construction company. We serve industrial plants, hospitals,
                shopping malls, department stores, processing lines and more. We provide expert design and installation services with a
                focus on quality and affordability, ensuring maximum value for our customers.
              </p>
            </div>

            <dl className="mt-10 grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-4">
              {facts.map((f) => (
                <div key={f.en} className="flex flex-col-reverse gap-1 bg-white p-5">
                  <dt>
                    <span className="block text-sm text-slate-700">{f.label}</span>
                    <span className="block text-xs text-slate-400">{f.en}</span>
                  </dt>
                  <dd className="font-display text-2xl font-semibold text-brand-700">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
                <Image src={projectImage("pole-top-pqm-zero-export", 1)} alt="ติดตั้งอุปกรณ์หัวเสา 22 kV โดย DU DEE POWER" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image src={projectImage("solar-5kw-residential-pathum-thani", 1)} alt="ติดตั้งโซลาร์เซลล์บ้านพักอาศัย" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image src={projectImage("underground-duct-bank-22kv", 6)} alt="งานก่อสร้าง Duct Bank ใต้ดิน" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
              </div>
            </div>
            <figure className="mt-3 border-l-4 border-brand-600 bg-slate-50 p-7">
              <Quote className="h-8 w-8 text-brand-600" aria-hidden />
              <blockquote className="mt-3 font-display text-xl leading-relaxed font-semibold text-slate-900">
                ใส่ใจทุกขั้นตอน พัฒนาตนเองไม่หยุดยั้ง และไม่มีคำว่าทิ้งงาน
              </blockquote>
              <figcaption className="mt-3 text-sm text-slate-500">คติพจน์ของ DU DEE POWER</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* We serve */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="container-page py-12">
          <p className="eyebrow">We Serve · กลุ่มลูกค้าที่เราให้บริการ</p>
          <ul className="mt-6 grid grid-cols-2 gap-px border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-6">
            {weServe.map((w) => (
              <li key={w.en} className="flex flex-col items-start gap-3 bg-white p-5">
                <w.icon className="h-7 w-7 text-brand-600" aria-hidden />
                <span>
                  <span className="block font-semibold text-slate-900">{w.th}</span>
                  <span className="block text-sm text-slate-500">{w.en}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section relative isolate overflow-hidden bg-brand-900">
        <div className="bg-blueprint absolute inset-0 -z-10" />
        <div className="container-page">
          <SectionHeading eyebrow="Mission & Vision" title="พันธกิจและวิสัยทัศน์" tone="dark" />
          <div className="grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
            <div className="bg-brand-900 p-8 md:p-10">
              <span className="grid h-14 w-14 place-items-center bg-brand-600 text-white">
                <Target className="h-7 w-7" aria-hidden />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-accent-300">MISSION · พันธกิจ</p>
              <p className="mt-4 font-display text-xl leading-relaxed font-semibold text-white md:text-2xl">
                ส่งมอบผลงานระบบไฟฟ้าที่มีคุณภาพสูงสุด ด้วยการบริการที่เป็นเลิศและทีมงานมืออาชีพ
                เพื่อเป็นพันธมิตรที่ลูกค้าไว้วางใจในการสร้างสรรค์โครงการที่ประสบความสำเร็จอย่างดีเยี่ยม
              </p>
            </div>
            <div className="bg-brand-900 p-8 md:p-10">
              <span className="grid h-14 w-14 place-items-center bg-accent-500 text-white">
                <Eye className="h-7 w-7" aria-hidden />
              </span>
              <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-accent-300">VISION · วิสัยทัศน์</p>
              <p className="mt-4 font-display text-xl leading-relaxed font-semibold text-white md:text-2xl">
                ก้าวสู่การเป็นผู้นำด้านวิศวกรรมแบบครบวงจร ที่ผสานนวัตกรรมและความยั่งยืนเข้าด้วยกัน
                เพื่อส่งมอบระบบไฟฟ้าที่อัจฉริยะ ปลอดภัย และเป็นมิตรต่อสิ่งแวดล้อมสำหรับอนาคต
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="คุณค่าที่เรายึดถือ" title="3 หลักการทำงานของเรา" />
          <div className="grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="relative overflow-hidden bg-white p-8 md:p-10">
                <span className="absolute top-6 right-8 font-display text-6xl leading-none font-semibold text-slate-100">{String(i + 1).padStart(2, "0")}</span>
                <span className="relative grid h-14 w-14 place-items-center bg-brand-600 text-white">
                  <v.icon className="h-7 w-7" aria-hidden />
                </span>
                <h3 className="relative mt-6 text-xl font-semibold">{v.title}</h3>
                <p className="relative mt-2 leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organization chart */}
      <section className="section border-t border-slate-200 bg-slate-50">
        <div className="container-page">
          <SectionHeading eyebrow="The Organization" title="โครงสร้างองค์กร" align="center" />
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto w-fit bg-brand-700 px-8 py-4 text-center text-white">
              <p className="font-display text-lg font-semibold">General Manager</p>
              <p className="text-sm text-brand-100">ผู้จัดการทั่วไป</p>
            </div>
            <div aria-hidden className="mx-auto h-8 w-px bg-slate-300" />
            <div aria-hidden className="mx-auto hidden h-px w-1/2 bg-slate-300 md:block" />
            <div className="grid gap-8 md:grid-cols-2 md:gap-12">
              {organization.map((d) => (
                <div key={d.name} className="flex flex-col items-center">
                  <div aria-hidden className="hidden h-8 w-px bg-slate-300 md:block" />
                  <div className="w-full border-t-[3px] border-brand-600 bg-white p-5 text-center shadow-[0_8px_24px_-16px_rgba(15,23,42,0.4)]">
                    <p className="font-display font-semibold text-slate-900">{d.name}</p>
                    <p className="text-sm text-slate-500">{d.th}</p>
                  </div>
                  <ul className="mt-3 grid w-full grid-cols-3 gap-2">
                    {d.units.map((u) => (
                      <li key={u} className="border border-slate-200 bg-white px-2 py-3 text-center text-sm font-medium text-slate-700">
                        {u}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Our Services" title="กลุ่มงานบริการของ DU DEE POWER" />
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {serviceContent.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-white p-7 transition-colors hover:bg-brand-50/50">
                <span className="grid h-12 w-12 place-items-center bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-wide text-brand-600 uppercase">{s.nameEn}</p>
                <h3 className="mt-1 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-slate-600">{s.cardBullets.join(" · ")}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  ดูรายละเอียด <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>

          {/* Company profile */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 bg-brand-700 p-8 text-center md:flex-row md:p-10 md:text-left">
            <div className="flex items-center gap-5">
              <Building2 className="hidden h-12 w-12 shrink-0 text-brand-200 md:block" aria-hidden />
              <div>
                <h2 className="text-2xl font-semibold text-white">Company Profile 2026</h2>
                <p className="mt-2 text-brand-100">ดาวน์โหลดเอกสารแนะนำบริษัท พร้อมผลงานอ้างอิงทั้ง {totalProjects} โครงการ (PDF)</p>
              </div>
            </div>
            <a href="/company-profile.pdf" download="DU-DEE-POWER-Company-Profile-2026.pdf" className="btn-white shrink-0">
              <Download className="h-5 w-5" aria-hidden /> ดาวน์โหลด
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
