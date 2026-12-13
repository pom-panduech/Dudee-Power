import Link from "next/link";
import { services, siteConfig } from "@/lib/site";

/** ปุ่มติดต่อ + ลิงก์บริการอื่น (internal linking) ท้ายหน้าบริการ */
export default function ServiceCta({ current }: { current: string }) {
  const others = services.filter((s) => s.href !== current);
  return (
    <section className="mb-16 space-y-10">
      <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 p-10 rounded-2xl shadow-xl">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">สนใจบริการนี้? ปรึกษาและขอใบเสนอราคา</h2>
        <p className="text-white/90 mb-6">ทีมวิศวกรพร้อมตอบทุกคำถาม ให้บริการกรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={`tel:${siteConfig.phone}`} className="bg-white text-blue-700 font-bold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors">
            โทร {siteConfig.phoneDisplay}
          </a>
          <Link href="/contact" className="border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white/10 transition-colors">
            ช่องทางติดต่ออื่น
          </Link>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">บริการอื่นของเรา</h2>
        <ul className="grid sm:grid-cols-3 gap-4">
          {others.map((s) => (
            <li key={s.href}>
              <Link
                href={s.href}
                className="block h-full bg-white p-5 rounded-xl border border-gray-200 shadow hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <span className="block font-bold text-gray-900 mb-1">{s.name}</span>
                <span className="block text-sm text-gray-600">{s.shortDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
