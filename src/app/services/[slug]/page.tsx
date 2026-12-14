import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CircleCheck, Images, Phone } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { CtaBanner, FaqSection, PageHero, ProcessSection, SectionHeading } from "@/components/ui";
import { getService, serviceContent } from "@/content/services";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return buildMetadata({
    title: s.seo.title,
    description: s.seo.description,
    path: `/services/${s.slug}`,
    keywords: s.seo.keywords,
    image: { url: s.heroImage, alt: s.h1 },
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const path = `/services/${s.slug}`;
  const related = serviceContent.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd
        data={serviceJsonLd({
          name: s.name,
          description: s.seo.description,
          path,
          serviceType: s.seo.serviceType,
          image: s.heroImage,
          offers: s.features.map((f) => f.title),
        })}
      />

      <PageHero
        eyebrow={s.eyebrow}
        title={s.h1}
        description={s.lead}
        image={s.heroImage}
        crumbs={[{ name: "บริการ", path: "/services" }, { name: s.name, path }]}
      >
        <a href={`tel:${siteConfig.phone}`} className="btn-white px-7 py-3.5">
          <Phone className="h-5 w-5" aria-hidden /> โทร {siteConfig.phoneDisplay}
        </a>
        <Link href="/contact" className="btn-outline-light px-7 py-3.5">
          ขอใบเสนอราคา <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>

      {/* Overview */}
      <section className="section">
        <div className="container-page grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="ภาพรวมบริการ" title={`${s.name} โดยทีมวิศวกรมืออาชีพ`} />
            <div className="-mt-4 space-y-5 text-lg leading-relaxed text-slate-600">
              {s.overview.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="relative pt-6 pr-6 sm:pt-10 sm:pr-10">
            <div aria-hidden className="absolute top-0 right-0 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)] bg-brand-100" />
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={s.gallery[0].src} alt={s.gallery[0].caption} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="relative -mt-12 ml-auto w-[88%] border-t-4 border-brand-600 bg-white p-6 shadow-[0_12px_32px_-14px_rgba(15,23,42,0.35)] sm:absolute sm:-bottom-10 sm:-left-6 sm:mt-0 sm:ml-0 sm:w-72">
              <p className="font-display font-semibold text-slate-900">เหมาะสำหรับ</p>
              <ul className="mt-3 space-y-2">
                {s.suitableFor.map((t) => (
                  <li key={t} className="flex items-center gap-2 text-slate-600">
                    <CircleCheck className="h-4 w-4 shrink-0 text-brand-600" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <SectionHeading
            eyebrow="ขอบเขตงาน"
            title="งานที่เราให้บริการ"
            description="ครอบคลุมทุกขั้นตอน ตั้งแต่ประเมิน ออกแบบ ติดตั้ง จนถึงทดสอบและส่งมอบ"
          />
          <div className="grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, i) => (
              <div key={f.title} className="group relative bg-white p-8 transition-colors hover:bg-brand-50/40">
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand-600 transition-transform duration-300 group-hover:scale-x-100" />
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center bg-brand-600 text-white">
                    <f.icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSection steps={s.process} />

      {/* Gallery */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-x-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="ผลงานจริง" title="ตัวอย่างการดำเนินงาน" />
            <Link href={s.portfolioHref} className="btn-outline mb-12 shrink-0 self-start md:self-auto">
              <Images className="h-4 w-4" aria-hidden /> ดูผลงานเพิ่มเติม
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {s.gallery.map((g, i) => (
              <figure key={`${g.src}-${i}`} className="group relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={g.src}
                  alt={g.caption}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 pt-16 text-sm font-medium text-white">
                  {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection faqs={s.faqs} description={`เกี่ยวกับบริการ${s.name}`} />

      {/* Related */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="บริการอื่น" title="กลุ่มงานอื่นของ DU DEE POWER" />
          <div className="grid gap-px border border-slate-200 bg-slate-200 md:grid-cols-2">
            {related.map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}`} className="group flex items-start gap-5 bg-white p-6 transition-colors hover:bg-brand-50/50">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <r.icon className="h-6 w-6" aria-hidden />
                </span>
                <span>
                  <span className="flex items-center gap-2 font-display text-lg font-semibold text-slate-900 group-hover:text-brand-700">{r.name} <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden /></span>
                  <span className="mt-1 block text-slate-600">{r.cardBullets.join(" · ")}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title={`สนใจบริการ${s.name}?`} />
    </>
  );
}
