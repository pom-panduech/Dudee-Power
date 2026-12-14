import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Building, CalendarDays, Clock3, Layers, MapPin } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import Gallery from "@/components/Gallery";
import ProjectGrid from "@/components/ProjectGrid";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { getProject, portfolio, projectCover, projectHref, projectImages } from "@/content/portfolio";
import { buildMetadata, projectJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string; project: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolio.flatMap((c) => c.projects.map((p) => ({ slug: c.slug, project: p.slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, project } = await params;
  const found = getProject(slug, project);
  if (!found) return {};
  const { category: c, project: p } = found;
  // ต่อชื่อจังหวัดท้าย title เฉพาะเมื่อชื่อผลงานยังไม่มีจังหวัด และไม่ทำให้ title ยาวเกินไป
  const addProvince = p.province && !p.title.includes(p.province) && p.title.length + p.province.length <= 50;
  const where = p.province ? ` ${p.province}` : "";
  // คำอธิบายสั้น ๆ ที่ซ้ำกันหลายโครงการ (เช่น โซลาร์เซลล์บ้าน) ใส่ชื่อผลงานนำหน้า เพื่อไม่ให้ description ซ้ำกัน
  const summary = p.description.length < 80 ? `${p.title} — ${p.description}` : p.description;
  return buildMetadata({
    title: addProvince ? `${p.title}${where}` : p.title,
    description: `${summary} ปี ${p.year}${where} โดย ${siteConfig.name}`,
    path: projectHref(c.slug, p.slug),
    keywords: [...c.seo.keywords.slice(0, 3), p.titleEn],
    image: { url: projectCover(p), alt: p.title },
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug, project } = await params;
  const found = getProject(slug, project);
  if (!found) notFound();
  const { category: c, project: p } = found;

  const path = projectHref(c.slug, p.slug);
  const images = projectImages(p);
  const index = c.projects.findIndex((x) => x.slug === p.slug);
  const prev = c.projects[index - 1];
  const next = c.projects[index + 1];
  const related = c.projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  const facts = [
    { icon: CalendarDays, label: "ปี", value: String(p.year) },
    { icon: Layers, label: "ประเภทงาน", value: c.titleEn },
    ...(p.province ? [{ icon: MapPin, label: "จังหวัด", value: p.province }] : []),
    ...(p.client ? [{ icon: Building, label: "ลูกค้า", value: p.client }] : []),
    ...(p.duration ? [{ icon: Clock3, label: "ระยะเวลา", value: p.duration }] : []),
  ];

  return (
    <>
      <JsonLd
        data={projectJsonLd({
          title: p.title,
          alternateName: p.titleEn,
          description: p.description,
          path,
          images,
          year: p.year,
          province: p.province,
        })}
      />
      <PageHero
        eyebrow={`${c.titleEn} · ${p.year}`}
        title={p.title}
        description={p.description}
        image={projectCover(p)}
        crumbs={[
          { name: "ผลงาน", path: "/portfolio" },
          { name: c.shortTitle, path: `/portfolio/${c.slug}` },
          { name: p.title, path },
        ]}
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="sr-only">รูปภาพผลงาน</h2>
            <Gallery photos={images.map((src, i) => ({ src, alt: `${p.title} - รูปที่ ${i + 1}` }))} />
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-slate-200 lg:sticky lg:top-24">
              <div className="border-b-[3px] border-brand-600 px-7 py-5">
                <p className="text-sm font-semibold text-brand-600">Project Reference</p>
                <p className="mt-1 font-display text-lg font-semibold text-slate-900">{p.titleEn}</p>
              </div>
              <dl className="divide-y divide-slate-200 px-7">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-4 py-4">
                    <f.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden />
                    <div>
                      <dt className="text-sm text-slate-500">{f.label}</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <div className="border-t border-slate-200 p-7">
                <p className="font-semibold text-slate-900">ขอบเขตงาน</p>
                <p className="mt-2 leading-relaxed text-slate-600">{p.description}</p>
                <div className="mt-6 flex flex-col gap-3">
                  <Link href="/contact" className="btn-primary">
                    ปรึกษางานลักษณะนี้ <ArrowRight className="h-4 w-4" aria-hidden />
                  </Link>
                  <Link href={c.serviceHref} className="btn-outline">
                    บริการ{c.serviceName}
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* ก่อนหน้า / ถัดไป */}
        <nav aria-label="ผลงานอื่นในหมวดนี้" className="container-page mt-16 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
          {prev ? (
            <Link href={projectHref(c.slug, prev.slug)} className="group flex items-center gap-4 bg-white p-6 transition-colors hover:bg-brand-50/50">
              <ArrowLeft className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:-translate-x-1" aria-hidden />
              <span>
                <span className="block text-sm text-slate-500">ผลงานก่อนหน้า</span>
                <span className="block font-semibold text-slate-900 group-hover:text-brand-700">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span className="hidden bg-white sm:block" />
          )}
          {next ? (
            <Link href={projectHref(c.slug, next.slug)} className="group flex items-center justify-end gap-4 bg-white p-6 text-right transition-colors hover:bg-brand-50/50">
              <span>
                <span className="block text-sm text-slate-500">ผลงานถัดไป</span>
                <span className="block font-semibold text-slate-900 group-hover:text-brand-700">{next.title}</span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 text-brand-600 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          ) : (
            <span className="hidden bg-white sm:block" />
          )}
        </nav>
      </section>

      {related.length > 0 && (
        <section className="section bg-slate-50">
          <div className="container-page">
            <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
              <SectionHeading eyebrow={c.titleEn} title={`${c.title}อื่น ๆ`} />
              <Link href={`/portfolio/${c.slug}`} className="btn-outline mb-12 shrink-0 self-start md:self-auto">
                ดูทั้งหมด {c.projects.length} โครงการ <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ProjectGrid category={c.slug} projects={related} />
          </div>
        </section>
      )}

      <CtaBanner title="สนใจงานลักษณะนี้?" />
    </>
  );
}
