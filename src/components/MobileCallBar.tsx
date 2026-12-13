import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";

/** แถบติดต่อด่วนด้านล่างจอ (มือถือเท่านั้น) — เพิ่มโอกาสที่ลูกค้าจะโทรหา */
export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-6px_20px_-12px_rgba(15,23,42,0.3)] md:hidden">
      <a href={`tel:${siteConfig.phone}`} className="flex items-center justify-center gap-2 bg-brand-600 py-4 font-semibold text-white active:bg-brand-700">
        <Phone className="h-4 w-4" aria-hidden /> โทรเลย
      </a>
      <Link href="/contact" className="flex items-center justify-center gap-2 py-4 font-semibold text-brand-700 active:bg-brand-50">
        <FileText className="h-4 w-4 shrink-0" aria-hidden /> <span className="whitespace-nowrap">ขอใบเสนอราคา</span>
      </Link>
    </div>
  );
}
