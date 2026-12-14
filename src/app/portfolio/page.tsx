import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ProjectGrid from "@/components/ProjectGrid";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { allProjects, portfolio, projectCover, projectHref, provincesWithProjects, totalProjects } from "@/content/portfolio";
import { buildMetadata, projectListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "ผลงานของเรา - ระบบไฟฟ้า โซลาร์เซลล์ และงานโยธา",
  description: `รวม ${totalProjects} ผลงานของ DU DEE POWER: โซลาร์เซลล์ 5 kW–100 kWp ระบบไฟฟ้ารถไฟฟ้าสายสีส้ม กราวด์สถานีไฟฟ้าย่อย 22 kV ย้ายตู้ MDB สถานีชาร์จ EV รีโนเวทบ้าน และ Duct Bank`,
  path: "/portfolio",
  keywords: ["ผลงานติดตั้งระบบไฟฟ้า", "ผลงานติดตั้งโซลาร์เซลล์", "ผลงานรีโนเวทบ้าน", "Project References"],
  image: { url: projectCover(portfolio[1].projects[0]), alt: "ผลงาน DU DEE POWER" },
});

export default function Portfolio() {
  return (
    <>
      <JsonLd
        data={projectListJsonLd(
          "ผลงานของ DU DEE POWER",
          "/portfolio",
          allProjects.map((p) => ({
            title: p.title,
            description: p.description,
            image: projectCover(p),
            url: projectHref(p.category.slug, p.slug),
          }))
        )}
      />
      <PageHero
        eyebrow={`Project References · ${totalProjects} โครงการ`}
        title="ผลงานที่ผ่านมา"
        description={`ผลงานจริงของ DU DEE POWER ทั้งงานติดตั้งโซลาร์เซลล์ งานระบบไฟฟ้า และงานออกแบบและก่อสร้างโยธา ใน ${provincesWithProjects.length} จังหวัดทั่วประเทศ`}
        image={projectCover(portfolio[1].projects[0])}
        crumbs={[{ name: "ผลงาน", path: "/portfolio" }]}
      />

      {/* At a glance */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="container-page grid grid-cols-2 lg:grid-cols-4">
          {[
            { value: totalProjects, label: "โครงการอ้างอิงทั้งหมด" },
            ...portfolio.map((c) => ({ value: c.projects.length, label: c.titleEn })),
          ].map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-1 border-slate-200 py-8 ${i % 2 === 1 ? "border-l pl-5 md:pl-8" : "pr-4"} ${
                i > 1 ? "border-t lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-8" : ""}`}
            >
              <dt className="text-sm text-slate-500 md:text-[15px]">{s.label}</dt>
              <dd className="font-display text-4xl font-semibold text-brand-700 md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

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
                  <p className="mt-4 text-sm font-semibold tracking-wide text-accent-300">{c.titleEn}</p>
                  <h2 className="mt-1 text-2xl font-semibold text-white md:text-3xl">{c.shortTitle}</h2>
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

      {/* Projects at a glance — ตารางผลงานทั้งหมด */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <SectionHeading eyebrow="Projects at a Glance" title="ผลงานทั้งหมดโดยสรุป" description="เรียงตามหมวดงานและปีที่ดำเนินการ คลิกชื่อโครงการเพื่อดูรายละเอียดและรูปภาพ" />
          <div className="grid gap-8 lg:grid-cols-3">
            {portfolio.map((c) => (
              <div key={c.slug} className="border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b-[3px] border-brand-600 px-6 py-4">
                  <h3 className="text-lg font-semibold">{c.titleEn}</h3>
                  <span className="font-display text-sm font-semibold text-brand-600">{c.projects.length}</span>
                </div>
                <ol className="divide-y divide-slate-100">
                  {c.projects.map((p) => (
                    <li key={p.slug}>
                      <Link href={projectHref(c.slug, p.slug)} className="group flex gap-4 px-6 py-3.5 transition-colors hover:bg-brand-50/50">
                        <span className="pt-0.5 font-display text-sm font-semibold text-slate-400">{p.year}</span>
                        <span className="flex-1">
                          <span className="block font-medium text-slate-900 group-hover:text-brand-700">{p.title}</span>
                          {p.province && (
                            <span className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                              <MapPin className="h-3.5 w-3.5" aria-hidden /> {p.province}
                            </span>
                          )}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest per category */}
      {portfolio.map((c, i) => (
        <section key={c.slug} className={`section ${i % 2 === 1 ? "bg-slate-50" : ""}`}>
          <div className="container-page">
            <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
              <SectionHeading eyebrow={`${c.titleEn} · ${c.projects.length} โครงการ`} title={c.title} />
              <Link href={`/portfolio/${c.slug}`} className="btn-outline mb-12 shrink-0 self-start md:self-auto">
                ดูทั้งหมด {c.projects.length} โครงการ <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ProjectGrid category={c.slug} projects={c.projects.slice(0, 3)} />
          </div>
        </section>
      ))}

      <CtaBanner />
    </>
  );
}
