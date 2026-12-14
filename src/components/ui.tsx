import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone, Plus, Siren } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import type { Faq, Step } from "@/content/services";

/* ───────── Page hero (ทุกหน้ายกเว้นหน้าแรก) ───────── */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
  crumbs?: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-900">
      <div className="bg-blueprint absolute inset-0 -z-10" />
      {image && (
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[40%] lg:block">
          <Image src={image} alt="" fill preload sizes="40vw" className="object-cover" />
          <div className="absolute inset-0 bg-brand-900/25" />
          <div className="absolute inset-y-0 left-0 w-1.5 bg-accent-500" />
        </div>
      )}

      <div className="container-page py-14 md:py-20 lg:py-24">
        <div className={`animate-fade-up ${image ? "lg:max-w-[54%]" : "max-w-4xl"}`}>
          {crumbs && <Breadcrumbs items={crumbs} tone="dark" />}
          {eyebrow && <span className="eyebrow mb-4 text-accent-300">{eyebrow}</span>}
          <h1 className="text-3xl leading-[1.25] font-semibold text-white md:text-5xl md:leading-[1.2]">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-brand-100/85">{description}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>

      <div aria-hidden className="flex h-1.5">
        <span className="w-1/3 bg-brand-500" />
        <span className="w-24 bg-accent-500" />
      </div>
    </section>
  );
}

/* ───────── Section heading ───────── */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  tone?: "light" | "dark";
}) {
  const center = align === "center";
  const dark = tone === "dark";
  return (
    <div className={`mb-12 ${center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {eyebrow && <span className={`eyebrow ${dark ? "text-accent-300" : ""}`}>{eyebrow}</span>}
      <h2 className={`mt-3 text-3xl leading-tight font-semibold md:text-[2.5rem] ${dark ? "text-white" : ""}`}>{title}</h2>
      {description && (
        <p className={`mt-4 text-lg leading-relaxed ${dark ? "text-brand-100/80" : "text-slate-600"}`}>{description}</p>
      )}
    </div>
  );
}

/* ───────── Process steps ───────── */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid border-t border-l border-white/15 md:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="border-r border-b border-white/15 p-7 transition-colors hover:bg-white/[0.04] md:p-8">
          <div className="flex items-center justify-between">
            <span className="font-display text-5xl font-semibold text-accent-400">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-xs font-semibold tracking-widest text-white/40">STEP</span>
          </div>
          <div className="mt-6 h-px w-10 bg-accent-400" />
          <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
          <p className="mt-2 leading-relaxed text-brand-100/75">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function ProcessSection({
  steps,
  title = "ขั้นตอนการทำงาน ชัดเจนทุกขั้น",
  description = "ทำงานอย่างเป็นระบบ โปร่งใส และตรวจสอบได้ ตั้งแต่วันแรกที่ติดต่อจนถึงวันส่งมอบงาน",
}: {
  steps: Step[];
  title?: string;
  description?: string;
}) {
  return (
    <section className="section relative isolate bg-brand-900">
      <div className="bg-blueprint absolute inset-0 -z-10" />
      <div className="container-page">
        <SectionHeading eyebrow="ขั้นตอนการทำงาน" title={title} description={description} tone="dark" />
        <ProcessSteps steps={steps} />
      </div>
    </section>
  );
}

/* ───────── FAQ ───────── */
export function FaqList({ faqs, withSchema = true }: { faqs: Faq[]; withSchema?: boolean }) {
  return (
    <div className="border-t border-slate-300">
      {withSchema && <JsonLd data={faqJsonLd(faqs)} />}
      {faqs.map((f, i) => (
        <details key={f.q} className="group border-b border-slate-300">
          <summary className="flex cursor-pointer list-none items-start gap-5 py-6 text-left">
            <span className="pt-1 font-display text-sm font-semibold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 font-display text-lg font-semibold text-slate-900 transition-colors group-hover:text-brand-700">
              {f.q}
            </span>
            <span className="grid h-8 w-8 shrink-0 place-items-center border border-slate-300 bg-white text-brand-600 transition-colors group-open:border-brand-600 group-open:bg-brand-600 group-open:text-white">
              <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </span>
          </summary>
          <p className="pr-12 pb-6 pl-10 leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FaqSection({ faqs, title = "คำถามที่พบบ่อย", description }: { faqs: Faq[]; title?: string; description?: string }) {
  return (
    <section className="section bg-slate-50">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow="FAQ" title={title} description={description} />
          <div className="bg-brand-700 p-7 text-white">
            <p className="font-display text-lg font-semibold">ยังมีคำถามอื่นอีกไหม?</p>
            <p className="mt-2 text-brand-100">ทีมวิศวกรยินดีให้คำปรึกษา โทรหาเราได้เลย</p>
            <a href={`tel:${siteConfig.phone}`} className="btn-white mt-6 w-full">
              <Phone className="h-4 w-4" aria-hidden /> {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={faqs} />
        </div>
      </div>
    </section>
  );
}

/* ───────── CTA banner ───────── */
export function CtaBanner({
  title = "พร้อมเริ่มงานของคุณแล้วหรือยัง?",
  text = "ปรึกษาทีมวิศวกรของเรา งานไฟฟ้า เครื่องกล โซลาร์เซลล์ หรืองานก่อสร้าง ประเมินหน้างานและเสนอราคาอย่างชัดเจน",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-700">
      <div className="bg-hatch absolute inset-0 -z-10" />
      <div className="container-page grid items-center gap-10 py-16 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="text-3xl leading-tight font-semibold text-white md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-lg text-brand-100">{text}</p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
            <Siren className="h-4 w-4 text-accent-300" aria-hidden /> บริการฉุกเฉินด้านระบบไฟฟ้า 24 ชั่วโมง
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
          <a href={`tel:${siteConfig.phone}`} className="btn-white px-7 py-4 text-lg">
            <Phone className="h-5 w-5" aria-hidden /> {siteConfig.phoneDisplay}
          </a>
          <Link href="/contact" className="btn-outline-light px-7 py-4 text-lg">
            ขอใบเสนอราคา <ArrowRight className="h-5 w-5" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ───────── Facebook icon (lucide ไม่มีโลโก้แบรนด์) ───────── */
export function FacebookIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}
