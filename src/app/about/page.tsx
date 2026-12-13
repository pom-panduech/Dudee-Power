import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download, Eye, Handshake, Quote, Sparkles, Target } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { serviceContent } from "@/content/services";
import { aboutPageJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "เกี่ยวกับเรา - บริษัท ดู ดี พาวเวอร์ จำกัด",
  description:
    "รู้จัก DU DEE POWER (บริษัท ดู ดี พาวเวอร์ จำกัด) ทีมวิศวกรไฟฟ้าประสบการณ์มากกว่า 10 ปี ให้บริการติดตั้งระบบไฟฟ้า ต่อเติมบ้านพักอาศัย และติดตั้งโซล่าเซลล์ ใส่ใจทุกขั้นตอน ไม่ทิ้งงาน",
  path: "/about",
  keywords: ["บริษัท ดู ดี พาวเวอร์", "ประวัติบริษัท", "วิศวกรไฟฟ้า"],
});

const values = [
  { icon: Target, title: "ใส่ใจทุกขั้นตอน", text: "ทุกรายละเอียดมีความหมาย ตั้งแต่การสำรวจหน้างาน การออกแบบ ไปจนถึงการเก็บงานก่อนส่งมอบ" },
  { icon: Sparkles, title: "พัฒนาตนเองไม่หยุดยั้ง", text: "เรียนรู้เทคโนโลยีและมาตรฐานใหม่อยู่เสมอ เพื่อส่งมอบงานที่ดีที่สุดให้ลูกค้า" },
  { icon: Handshake, title: "ไม่มีคำว่าทิ้งงาน", text: "รับผิดชอบต่อทุกคำมั่นสัญญา ทำงานจนจบและอยู่เคียงข้างลูกค้าหลังส่งมอบ" },
];

export default function About() {
  return (
    <>
      <JsonLd data={aboutPageJsonLd()} />
      <PageHero
        eyebrow="เกี่ยวกับเรา"
        title="รากฐานที่แข็งแกร่ง จากความเชี่ยวชาญสู่งานวิศวกรรมที่ยั่งยืน"
        description="บริษัท ดู ดี พาวเวอร์ จำกัด ผู้เชี่ยวชาญด้านระบบไฟฟ้า ต่อเติมบ้านพักอาศัย และโซล่าเซลล์ ประสบการณ์มากกว่า 10 ปี"
        image="/electrical5.jpg"
        crumbs={[{ name: "เกี่ยวกับเรา", path: "/about" }]}
      />

      {/* Story */}
      <section className="section">
        <div className="container-page grid items-start gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="เรื่องราวของเรา" title="จากทีมวิศวกรไฟฟ้า สู่บริการครบวงจรเพื่อบ้านและธุรกิจ" />
            <div className="-mt-4 space-y-5 text-lg leading-relaxed text-slate-600">
              <p>
                บริษัท ดู ดี พาวเวอร์ จำกัด (DU DEE POWER) ก่อตั้งขึ้นบนเจตนารมณ์ที่ต้องการยกระดับมาตรฐานงานวิศวกรรมในประเทศไทย
                เราเริ่มต้นจากการรวมตัวของกลุ่มวิศวกรไฟฟ้าที่มีประสบการณ์เข้มข้นในสายงานอุตสาหกรรม โดยมีหมุดหมายสำคัญคือการส่งมอบงานระบบไฟฟ้าที่ไม่ใช่แค่
                “ใช้งานได้” แต่ต้อง “ดีที่สุดและปลอดภัยที่สุด” ตามหลักวิศวกรรมสากล
              </p>
              <p>
                จากจุดเริ่มต้นในการให้บริการติดตั้งระบบไฟฟ้าสำหรับสถานประกอบการและโรงงานขนาดเล็ก เราพิสูจน์ให้เห็นถึงความใส่ใจในทุกรายละเอียด
                ความซื่อสัตย์ต่อวิชาชีพ และ “ความรับผิดชอบต่อคำมั่นสัญญา” จนได้รับความไว้วางใจและขยายบริการครอบคลุมงานต่อเติมบ้านพักอาศัย
                งานรั้วและกำแพงกันดิน และงานติดตั้งโซล่าเซลล์ ทั้งสำหรับบ้านพักอาศัยและธุรกิจ
              </p>
              <p>
                วันนี้ DU DEE POWER ภาคภูมิใจที่ได้รับความไว้วางใจจากลูกค้าหลากหลายกลุ่ม ทั้งเจ้าของบ้านพักอาศัย อาคารพาณิชย์ โรงงานอุตสาหกรรม
                และโครงการขนาดใหญ่ เราผสานองค์ความรู้ทางวิศวกรรมเข้ากับเทคโนโลยีพลังงานสะอาด เพื่อให้บ้านและธุรกิจของลูกค้าปลอดภัย ประหยัดพลังงาน
                และใช้งานได้อย่างมั่นใจในระยะยาว
              </p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
                <Image src="/electrical7.jpg" alt="งานระบบสายส่งไฟฟ้าแรงสูง 22 kV โดย DU DEE POWER" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image src="/construction1.jpg" alt="งานก่อสร้างรั้วและกำแพงกันดิน" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
              </div>
              <div className="relative aspect-square overflow-hidden">
                <Image src="/solar2.jpg" alt="งานติดตั้งโซล่าเซลล์" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover" />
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

      {/* Vision */}
      <section className="section relative isolate overflow-hidden bg-brand-900">
        <div className="bg-blueprint absolute inset-0 -z-10" />
        <div className="container-page mx-auto max-w-4xl text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center bg-brand-600 text-white">
            <Eye className="h-7 w-7" aria-hidden />
          </span>
          <h2 className="mt-6 text-base font-semibold text-accent-300">วิสัยทัศน์ของเรา</h2>
          <p className="mt-6 font-display text-2xl leading-relaxed font-semibold text-white md:text-4xl md:leading-snug">
            “มุ่งสู่การเป็นผู้นำด้านงานวิศวกรรมไฟฟ้า งานต่อเติมบ้าน และพลังงานแสงอาทิตย์ ที่ได้รับความไว้วางใจสูงสุดในระดับภูมิภาค”
          </p>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-brand-100/80">
            เรามุ่งหวังที่จะเป็น “มาตรฐานใหม่” ของวงการวิศวกรรมไทย ที่ซึ่งคุณภาพงานระดับสูงมาพร้อมความคุ้มค่าและความรับผิดชอบ
            และจะไม่หยุดแสวงหาเทคโนโลยีที่ดีที่สุดเพื่อส่งมอบให้กับลูกค้า
          </p>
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

      {/* What we do */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <SectionHeading eyebrow="สิ่งที่เราทำ" title="บริการของ DU DEE POWER" />
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {serviceContent.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-white p-7 transition-colors hover:bg-brand-50/50">
                <span className="grid h-12 w-12 place-items-center bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <s.icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{s.name}</h3>
                <p className="mt-2 text-slate-600">{s.cardBullets.join(" · ")}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                  ดูรายละเอียด <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            ))}
          </div>

          {/* Company profile */}
          <div className="mt-12 flex flex-col items-center justify-between gap-6 bg-brand-700 p-8 text-center md:flex-row md:p-10 md:text-left">
            <div>
              <h2 className="text-2xl font-semibold text-white">Company Profile</h2>
              <p className="mt-2 text-brand-100">ดาวน์โหลดเอกสารแนะนำบริษัท DU DEE POWER (PDF)</p>
            </div>
            <a href="/company-profile.pdf" download="DU-DEE-POWER-Company-Profile.pdf" className="btn-white shrink-0">
              <Download className="h-5 w-5" aria-hidden /> ดาวน์โหลด
            </a>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
