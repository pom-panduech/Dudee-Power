import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import ProjectGrid from "@/components/ProjectGrid";
import { CtaBanner, PageHero, SectionHeading } from "@/components/ui";
import { getPortfolio, portfolio, projectCover, projectHref } from "@/content/portfolio";
import { buildMetadata, projectListJsonLd } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = getPortfolio(slug);
  if (!c) return {};
  return buildMetadata({
    title: c.title,
    description: c.seo.description,
    path: `/portfolio/${c.slug}`,
    keywords: c.seo.keywords,
    image: { url: c.cover, alt: c.title },
  });
}

export default async function PortfolioCategoryPage({ params }: Props) {
  const { slug } = await params;
  const c = getPortfolio(slug);
  if (!c) notFound();

  const path = `/portfolio/${c.slug}`;
  const others = portfolio.filter((p) => p.slug !== c.slug);

  return (
    <>
      <JsonLd
        data={projectListJsonLd(
          c.title,
          path,
          c.projects.map((p) => ({ title: p.title, description: p.description, image: projectCover(p), url: projectHref(c.slug, p.slug) }))
        )}
      />
      <PageHero
        eyebrow={`${c.titleEn} · ${c.projects.length} โครงการ`}
        title={c.title}
        description={c.intro}
        image={c.cover}
        crumbs={[{ name: "ผลงาน", path: "/portfolio" }, { name: c.shortTitle, path }]}
      >
        <Link href={c.serviceHref} className="btn-white px-7 py-3.5">
          บริการ{c.serviceName} <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>

      <section className="section">
        <div className="container-page">
          <h2 className="sr-only">รายการ{c.title}</h2>
          <ProjectGrid category={c.slug} projects={c.projects} />
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container-page">
          <SectionHeading eyebrow="ผลงานหมวดอื่น" title="ดูผลงานด้านอื่นของเรา" />
          <div className="grid gap-3 md:grid-cols-2">
            {others.map((o) => (
              <Link key={o.slug} href={`/portfolio/${o.slug}`} className="group relative isolate block aspect-[16/9] overflow-hidden">
                <Image src={o.cover} alt={o.title} fill sizes="(min-width: 768px) 50vw, 100vw" className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-500 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex h-full flex-col justify-end p-7">
                  <p className="w-fit bg-brand-600 px-3 py-1 text-xs font-semibold text-white">{o.projects.length} โครงการ</p>
                  <p className="mt-3 flex items-center gap-2 font-display text-2xl font-semibold text-white">
                    {o.title} <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden />
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="อยากได้ผลงานแบบนี้ที่บ้านหรือธุรกิจของคุณ?" />
    </>
  );
}
