import Link from "next/link";
import Image from "next/image";
import { fullAddress, googleMapsUrl, portfolioCategories, services, siteConfig } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand + NAP (Name / Address / Phone) */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-3 mb-4">
            <Image src={siteConfig.logo} alt={`โลโก้ ${siteConfig.name}`} width={48} height={48} className="rounded-lg" />
            <span className="text-2xl font-bold text-white">{siteConfig.name}</span>
          </Link>
          <p className="mb-4 leading-relaxed">
            {siteConfig.legalName} — {siteConfig.tagline} สำหรับบ้านพักอาศัย อาคาร และโรงงาน
            ในกรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ
          </p>
          <address className="not-italic space-y-1">
            <p>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                {fullAddress}
              </a>
            </p>
            <p>
              โทร:{" "}
              <a href={`tel:${siteConfig.phone}`} className="font-semibold text-white hover:underline">
                {siteConfig.phoneDisplay}
              </a>
            </p>
            <p>
              อีเมล:{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-white hover:underline">
                {siteConfig.email}
              </a>
            </p>
          </address>
        </div>

        {/* Services */}
        <nav aria-label="บริการ">
          <h2 className="text-white font-bold text-lg mb-4">บริการของเรา</h2>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Portfolio + company */}
        <nav aria-label="ผลงานและข้อมูลบริษัท">
          <h2 className="text-white font-bold text-lg mb-4">ผลงานของเรา</h2>
          <ul className="space-y-2 mb-6">
            {portfolioCategories.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="hover:text-white transition-colors">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">เกี่ยวกับเรา</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">ติดต่อเรา</Link>
            </li>
            <li>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                Facebook
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-blue-600/50">
        <p className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-sm text-blue-200">
          © {year} {siteConfig.legalName} ({siteConfig.name}) สงวนลิขสิทธิ์
        </p>
      </div>
    </footer>
  );
}
