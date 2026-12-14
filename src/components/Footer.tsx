import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { FacebookIcon } from "@/components/ui";
import { serviceContent } from "@/content/services";
import { portfolio } from "@/content/portfolio";
import { fullAddress, googleMapsUrl, siteConfig } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-steel-950 pb-20 text-slate-400 md:pb-0">
      {/* แถบติดต่อด่วน */}
      <div className="border-b border-white/10">
        <div className="container-page grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
          <a href={`tel:${siteConfig.phone}`} className="group flex items-center gap-4 py-6 md:pr-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-brand-600 text-white">
              <Phone className="h-5 w-5" aria-hidden />
            </span>
            <span>
              <span className="block text-sm">โทรปรึกษา / ฉุกเฉิน 24 ชม.</span>
              <span className="block font-display text-xl font-semibold text-white group-hover:text-brand-300">{siteConfig.phoneDisplay}</span>
            </span>
          </a>
          <a href={`mailto:${siteConfig.email}`} className="group flex items-center gap-4 py-6 md:px-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center border border-white/15 text-white">
              <Mail className="h-5 w-5" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-sm">อีเมล</span>
              <span className="block truncate font-display text-lg font-semibold text-white group-hover:text-brand-300">{siteConfig.email}</span>
            </span>
          </a>
          <Link href="/contact" className="group flex items-center justify-between gap-4 py-6 md:pl-6">
            <span>
              <span className="block text-sm">ต้องการใบเสนอราคา?</span>
              <span className="block font-display text-lg font-semibold text-white group-hover:text-brand-300">ติดต่อทีมงาน</span>
            </span>
            <ArrowRight className="h-5 w-5 text-white transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>

      <div className="container-page grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-12 lg:py-16">
        {/* Brand */}
        <div className="lg:col-span-4">
          <Link href="/" className="flex items-center gap-3">
            <Image src={siteConfig.logo} alt={`โลโก้ ${siteConfig.name}`} width={48} height={48} className="h-12 w-12 bg-white object-contain p-0.5" />
            <span className="leading-tight">
              <span className="block font-display text-xl font-bold text-white">{siteConfig.name}</span>
              <span className="block text-xs text-slate-500">{siteConfig.legalName}</span>
            </span>
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            บริษัทออกแบบและก่อสร้างทางวิศวกรรม {siteConfig.tagline} สำหรับโรงงาน อาคาร และบ้านพักอาศัย
            ดูแลโดยทีมวิศวกร · {siteConfig.slogan}
          </p>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 border border-white/15 px-4 py-2 text-sm text-white transition-colors hover:border-white/40"
          >
            <FacebookIcon className="h-4 w-4" /> ติดตามเราบน Facebook
          </a>
        </div>

        {/* Services */}
        <nav aria-label="บริการ" className="lg:col-span-3">
          <h2 className="border-b border-white/10 pb-3 font-display text-base font-semibold text-white">บริการ</h2>
          <ul className="mt-5 space-y-3">
            {serviceContent.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="transition-colors hover:text-white">{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company */}
        <nav aria-label="บริษัท" className="lg:col-span-2">
          <h2 className="border-b border-white/10 pb-3 font-display text-base font-semibold text-white">ผลงานและบริษัท</h2>
          <ul className="mt-5 space-y-3">
            {portfolio.map((p) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="transition-colors hover:text-white">{p.title}</Link>
              </li>
            ))}
            <li><Link href="/about" className="transition-colors hover:text-white">เกี่ยวกับเรา</Link></li>
            <li><Link href="/contact" className="transition-colors hover:text-white">ติดต่อเรา</Link></li>
          </ul>
        </nav>

        {/* Contact (NAP) */}
        <div className="md:col-span-2 lg:col-span-3">
          <h2 className="border-b border-white/10 pb-3 font-display text-base font-semibold text-white">สำนักงาน</h2>
          <address className="mt-5 space-y-4 not-italic">
            <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-white">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden />
              {fullAddress}
            </a>
            <p className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-400" aria-hidden />
              <span>จันทร์–ศุกร์ 08:30–17:30 · เสาร์ 09:00–12:00</span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {year} {siteConfig.legalName} สงวนลิขสิทธิ์</p>
          <p>ให้บริการ: กรุงเทพฯ · นนทบุรี · ปทุมธานี · สมุทรปราการ</p>
        </div>
      </div>
    </footer>
  );
}
