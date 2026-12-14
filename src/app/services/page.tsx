import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CircleCheck } from "lucide-react";
import { CtaBanner, PageHero, ProcessSection } from "@/components/ui";
import { generalProcess, serviceContent } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "บริการ ระบบไฟฟ้า เครื่องกล โซลาร์เซลล์ และงานโยธา",
  description:
    "บริการของ DU DEE POWER: งานวิศวกรรมไฟฟ้าและเครื่องกล (HV/MV/LV ตู้ MDB ระบบกราวด์ Fire Alarm) โซลาร์เซลล์และระบบไฟฟ้า EV Charger และงานออกแบบและก่อสร้างโยธา",
  path: "/services",
  keywords: ["บริการติดตั้งระบบไฟฟ้า", "ติดตั้งโซลาร์เซลล์", "รับเหมาก่อสร้าง"],
});

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Our Services · บริการของเรา"
        title="งานวิศวกรรมไฟฟ้า เครื่องกล และโยธา ออกแบบและติดตั้งครบวงจร"
        description="งานวิศวกรรมไฟฟ้าและเครื่องกล โซลาร์เซลล์และ EV Charger และงานโยธา ดูแลตั้งแต่ออกแบบ ติดตั้ง จนถึงส่งมอบ สำหรับโรงงาน อาคาร และบ้านพักอาศัย"
        image="/projects/mdb-relocation/01.jpg"
        crumbs={[{ name: "บริการ", path: "/services" }]}
      />

      <section className="section">
        <div className="container-page divide-y divide-slate-200 border-y border-slate-200">
          {serviceContent.map((s, i) => {
            const reverse = i % 2 === 1;
            return (
              <article key={s.slug} className="grid items-center gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
                <Link
                  href={`/services/${s.slug}`}
                  className={`group relative block aspect-[4/3] overflow-hidden ${reverse ? "lg:order-2" : ""}`}
                >
                  <Image
                    src={s.heroImage}
                    alt={s.h1}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-0 left-0 bg-brand-600 px-4 py-2 font-display text-sm font-semibold text-white">
                    {String(i + 1).padStart(2, "0")} / {String(serviceContent.length).padStart(2, "0")}
                  </span>
                </Link>
                <div>
                  <span className="flex items-center gap-3">
                    <span className="grid h-12 w-12 place-items-center bg-brand-600 text-white">
                      <s.icon className="h-6 w-6" aria-hidden />
                    </span>
                    <span className="font-display text-sm font-semibold text-brand-600">{s.eyebrow}</span>
                  </span>
                  <h2 className="mt-5 text-3xl leading-tight font-semibold md:text-4xl">{s.h1}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-600">{s.lead}</p>
                  <ul className="mt-6 grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2">
                    {s.features.slice(0, 4).map((f) => (
                      <li key={f.title} className="flex items-start gap-2 bg-white p-3.5 text-slate-700">
                        <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" aria-hidden /> {f.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link href={`/services/${s.slug}`} className="btn-primary">
                      รายละเอียดบริการ <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link href={s.portfolioHref} className="btn-outline">
                      ดูผลงาน
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ProcessSection steps={generalProcess} />
      <CtaBanner />
    </>
  );
}
