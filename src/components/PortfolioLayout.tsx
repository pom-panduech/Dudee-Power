import React from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";

interface PortfolioLayoutProps {
  children: React.ReactNode;
  title: string;
  /** path ของหน้าปัจจุบัน ใช้ทำ breadcrumb */
  path: string;
  /** คำอธิบายใต้หัวข้อ (ช่วยให้หน้ามีเนื้อหาสำหรับ SEO) */
  intro?: string;
  /** ลิงก์ไปหน้าบริการที่เกี่ยวข้อง */
  serviceHref?: string;
  serviceName?: string;
}

export default function PortfolioLayout({ children, title, path, intro, serviceHref, serviceName }: PortfolioLayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 pt-16">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Breadcrumbs items={[{ name: "ผลงานของเรา", path: "/portfolio" }, { name: title, path }]} />
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-teal-600 to-green-600 bg-clip-text text-transparent mb-4">
            {title}
          </h1>
          {intro && <p className="text-xl text-gray-600 max-w-3xl mx-auto">{intro}</p>}
        </div>

        {children}

        {serviceHref && serviceName && (
          <div className="text-center mt-16">
            <Link
              href={serviceHref}
              className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white font-bold py-3 px-8 rounded-lg transition-all transform hover:scale-105 shadow-lg"
            >
              ดูรายละเอียดบริการ{serviceName}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
