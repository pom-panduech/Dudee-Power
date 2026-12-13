import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "ไม่พบหน้าที่คุณต้องการ",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-16">
      <Header />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-6xl font-black text-blue-600 mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">ไม่พบหน้าที่คุณต้องการ</h1>
        <p className="text-lg text-gray-600 mb-10">หน้านี้อาจถูกย้ายหรือลบไปแล้ว ลองดูบริการของเราด้านล่าง</p>
        <ul className="grid sm:grid-cols-2 gap-4 mb-10 text-left">
          {services.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="block bg-white p-5 rounded-xl border border-gray-200 shadow hover:shadow-lg transition-all">
                <span className="block font-bold text-gray-900">{s.name}</span>
                <span className="block text-sm text-gray-600">{s.shortDescription}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/" className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold py-3 px-8 rounded-lg shadow-lg">
          กลับหน้าแรก
        </Link>
      </div>
    </div>
  );
}
