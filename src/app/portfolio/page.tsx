import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ProjectGrid from "@/components/ProjectGrid";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { portfolio } from "@/content/portfolio";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "ผลงานของเรา - ระบบไฟฟ้า ต่อเติมบ้าน โซล่าเซลล์",
  description:
    "รวมผลงานของ DU DEE POWER: งานติดตั้งระบบไฟฟ้า งานต่อเติมบ้าน รั้วและกำแพงกันดิน และงานติดตั้งโซล่าเซลล์ บ้านพักอาศัย อาคาร และโรงงาน",
  path: "/portfolio",
  keywords: ["ผลงานช่างไฟฟ้า", "ผลงานต่อเติมบ้าน", "ผลงานติดตั้งโซล่าเซลล์"],
});

export default function Portfolio() {
  const total = portfolio.reduce((n, c) => n + c.projects.length, 0);
  return (
    <>
      <PageHero
        eyebrow={`ผลงานทั้งหมด ${total} โครงการ`}
        title="ผลงานที่เราภูมิใจ"
        description="ตัวอย่างงานจริงของ DU DEE POWER ทั้งงานติดตั้งระบบไฟฟ้า งานต่อเติมบ้านและก่อสร้าง และงานติดตั้งโซล่าเซลล์"
        image="/electrical3.jpg"
        crumbs={[{ name: "ผลงาน", path: "/portfolio" }]}
      />

      {/* Categories */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="หมวดผลงาน" title="เลือกดูผลงานตามประเภทงาน" />
          <div className="grid gap-3 lg:grid-cols-3">
            {portfolio.map((c) => (
              <Link
                key={c.slug}
                href={`/portfolio/${c.slug}`}
                className="group relative isolate block aspect-[4/5] overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]"
              >
                <Image src={c.cover} alt={c.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex h-full flex-col justify-end p-8">
                  <span className="w-fit bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white">{c.projects.length} โครงการ</span>
                  <h2 className="mt-4 text-2xl font-semibold text-white md:text-3xl">{c.shortTitle}</h2>
                  <p className="mt-2 text-slate-300">{c.intro}</p>
                  <span className="mt-5 inline-flex items-center gap-2 font-semibold text-white">
                    ดูผลงาน <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All projects */}
      {portfolio.map((c, i) => (
        <section key={c.slug} className={`section ${i % 2 === 0 ? "bg-slate-50" : ""}`}>
          <div className="container-page">
            <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
              <SectionHeading eyebrow={`${c.projects.length} โครงการ`} title={c.title} />
              <Link href={`/portfolio/${c.slug}`} className="btn-outline mb-12 shrink-0 self-start md:self-auto">
                ดูหมวดนี้ <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ProjectGrid projects={c.projects.slice(0, 3)} />
          </div>
        </section>
      ))}

      <CtaBanner />
    </>
  );
}
