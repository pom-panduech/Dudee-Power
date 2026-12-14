import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui";
import { serviceContent } from "@/content/services";

export const metadata: Metadata = {
  title: "ไม่พบหน้าที่คุณต้องการ",
  description: "ไม่พบหน้าที่คุณต้องการบนเว็บไซต์ DU DEE POWER กลับไปหน้าแรกหรือดูบริการของเรา",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="ไม่พบหน้าที่คุณต้องการ"
        description="หน้านี้อาจถูกย้ายหรือลบไปแล้ว ลองดูบริการของเราด้านล่าง หรือกลับไปหน้าแรก"
      >
        <Link href="/" className="btn-white px-7 py-3.5">
          กลับหน้าแรก <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
      </PageHero>
      <section className="section">
        <div className="container-page grid gap-px border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {serviceContent.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="group bg-white p-7 transition-colors hover:bg-brand-50/50">
              <span className="grid h-12 w-12 place-items-center bg-brand-600 text-white">
                <s.icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{s.name}</h2>
              <p className="mt-2 text-slate-600">{s.cardBullets.join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
