import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Breadcrumb ที่มองเห็นได้ + BreadcrumbList JSON-LD สำหรับ Google */
export default function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const all = [{ name: "หน้าแรก", path: "/" }, ...items];
  const dark = tone === "dark";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav aria-label="breadcrumb" className={`mb-8 text-sm ${dark ? "text-white/60" : "text-slate-500"}`}>
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((item, index) => {
            const isLast = index === all.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-1.5">
                {isLast ? (
                  <span aria-current="page" className={dark ? "text-white" : "font-medium text-slate-800"}>
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className={`transition-colors ${dark ? "hover:text-white" : "hover:text-brand-700"}`}>
                      {item.name}
                    </Link>
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden />
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
