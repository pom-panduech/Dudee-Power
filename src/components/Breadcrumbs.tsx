import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Crumb = { name: string; path: string };

/** Breadcrumb ที่มองเห็นได้ + BreadcrumbList JSON-LD สำหรับ Google */
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all = [{ name: "หน้าแรก", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav aria-label="breadcrumb" className="mb-8 text-sm text-gray-500">
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((item, index) => {
            const isLast = index === all.length - 1;
            return (
              <li key={item.path} className="flex items-center gap-2">
                {isLast ? (
                  <span aria-current="page" className="text-gray-700 font-medium">
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.path} className="hover:text-blue-600 transition-colors">
                      {item.name}
                    </Link>
                    <span aria-hidden="true">/</span>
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
