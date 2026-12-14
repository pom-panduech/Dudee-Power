"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/lib/site";

const nav = [
  { href: "/", label: "หน้าแรก" },
  { href: "/services", label: "บริการ" },
  { href: "/portfolio", label: "ผลงาน" },
  { href: "/about", label: "เกี่ยวกับเรา" },
  { href: "/contact", label: "ติดต่อเรา" },
];

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 8, () => false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_20px_-12px_rgba(15,23,42,0.25)]" : ""
      }`}
    >
      <nav aria-label="เมนูหลัก" className="container-page flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src={siteConfig.logo}
            alt="โลโก้ DU DEE POWER"
            width={44}
            height={44}
            className="h-11 w-11 border border-slate-200 bg-white object-contain p-0.5"
          />
          <span className="border-l border-slate-200 pl-3 leading-tight">
            <span className="block font-display text-lg font-bold text-brand-900">DU DEE POWER</span>
            <span className="block text-[11px] font-medium tracking-[0.14em] text-slate-500">ELECTRICAL · SOLAR · CIVIL</span>
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden h-full items-stretch lg:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center px-4 text-[15px] font-medium transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-[3px] after:transition-colors ${
                  active ? "text-brand-700 after:bg-brand-600" : "text-slate-700 after:bg-transparent hover:text-brand-700 hover:after:bg-brand-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <a href={`tel:${siteConfig.phone}`} className="hidden items-center gap-3 xl:flex">
            <span className="grid h-10 w-10 place-items-center bg-brand-50 text-brand-600">
              <Phone className="h-4 w-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-xs text-slate-500">โทรปรึกษาฟรี</span>
              <span className="block font-display font-semibold text-slate-900">{siteConfig.phoneDisplay}</span>
            </span>
          </a>
          <Link href="/contact" className="btn-primary hidden px-5 py-2.5 text-[15px] md:inline-flex">
            ขอใบเสนอราคา <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="border border-slate-200 p-2.5 text-slate-900 transition-colors hover:bg-slate-50 lg:hidden"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="container-page py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-slate-100 px-1 py-3.5 text-base font-medium ${
                  isActive(item.href) ? "text-brand-700" : "text-slate-800"
                }`}
              >
                {item.label}
                <ArrowRight className="h-4 w-4 opacity-40" aria-hidden />
              </Link>
            ))}
            <a href={`tel:${siteConfig.phone}`} className="btn-primary mt-4 mb-2 w-full">
              <Phone className="h-4 w-4" aria-hidden />
              โทร {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
