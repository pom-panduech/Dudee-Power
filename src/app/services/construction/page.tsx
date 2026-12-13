import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ServiceCta from "@/components/ServiceCta";
import { buildMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/services/construction";

export const metadata: Metadata = buildMetadata({
  title: "รับเหมาต่อเติมบ้าน ทำรั้วคอนกรีต และกำแพงกันดิน",
  description: "รับเหมาต่อเติมบ้านพักอาศัย ก่อสร้างรั้วคอนกรีตเสริมเหล็ก และกำแพงกันดิน ควบคุมงานโดยทีมวิศวกร งานแข็งแรง ตรงแบบ ตรงเวลา ตรงงบประมาณ กรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ",
  path: PATH,
  keywords: ["รับเหมาต่อเติมบ้าน","ต่อเติมบ้าน","ทำรั้วบ้าน","รั้วคอนกรีต","กำแพงกันดิน","ผู้รับเหมาก่อสร้าง"],
  image: { url: "/construction1.jpg", alt: "งานก่อสร้างรั้วคอนกรีตและกำแพงกันดินโดย DU DEE POWER" },
});

const serviceLd = serviceJsonLd({
  name: "รับเหมาต่อเติมบ้าน ทำรั้ว และกำแพงกันดิน",
  description: "รับเหมาต่อเติมบ้านพักอาศัย ก่อสร้างรั้วคอนกรีตเสริมเหล็ก และกำแพงกันดิน ควบคุมงานโดยทีมวิศวกร งานแข็งแรง ตรงแบบ ตรงเวลา ตรงงบประมาณ กรุงเทพฯ นนทบุรี ปทุมธานี และสมุทรปราการ",
  path: PATH,
  serviceType: "Home extension and renovation",
  image: "/construction1.jpg",
  offers: ["ต่อเติมบ้านพักอาศัย","ก่อสร้างรั้วคอนกรีตเสริมเหล็ก","ก่อสร้างกำแพงกันดิน","ควบคุมงานก่อสร้าง"],
});

export default function ConstructionServices() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-50 pt-16">
      <Header />

      {/* Service Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <JsonLd data={serviceLd} />
        <Breadcrumbs items={[{ name: "บริการ", path: "/services" }, { name: "ต่อเติมบ้านและทำรั้ว", path: PATH }]} />
        <div className="text-center mb-16">
          <div className="inline-block p-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-2xl mb-8">
            <div className="bg-white rounded-2xl px-8 py-4">
              <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600">
                รับเหมาต่อเติมบ้าน ทำรั้ว และกำแพงกันดิน
              </h1>
            </div>
          </div>


        </div>

        {/* Main Content - Image and Description Side by Side */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Image Section */}
          <div className="relative rounded-xl overflow-hidden shadow-lg group">
            <Image
              src="/construction1.jpg"
              alt="งานก่อสร้างรั้วคอนกรีตและกำแพงกันดิน"
              width={600}
              height={450}
              className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Description Section */}
          <div>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              บริหารจัดการและควบคุมงานก่อสร้างโดยทีมวิศวกรและช่างผู้เชี่ยวชาญที่มีประสบการณ์สูง
              มุ่งเน้นงานก่อสร้างคุณภาพ โดยเฉพาะงานรั้วและงานต่อเติมบ้านพักอาศัย
              พร้อมระบบติดตามงานอย่างเป็นขั้นตอน และควบคุมคุณภาพอย่างเข้มงวดในทุกกระบวนการ
              เพื่อให้ลูกค้าได้รับผลงานที่แข็งแรง สวยงาม และตรงตามมาตรฐาน
            </p>

            {/* Service Details */}
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-2xl shadow-2xl p-8 border border-blue-700">
              <h2 className="text-2xl font-bold text-white mb-6 tracking-wide">
                บริการของเรา
              </h2>

              <ul className="space-y-4 text-blue-100">
                <li className="flex items-start hover:translate-x-1 transition-all duration-200">
                  <div className="bg-blue-600 p-2 rounded-lg mr-4 shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="leading-relaxed">
                    บริหารโครงการก่อสร้างครบวงจร ด้วยทีมวิศวกรผู้เชี่ยวชาญ
                  </span>
                </li>

                <li className="flex items-start hover:translate-x-1 transition-all duration-200">
                  <div className="bg-blue-600 p-2 rounded-lg mr-4 shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="leading-relaxed">
                    ควบคุมงานก่อสร้างให้เป็นไปตามแผน เวลา และงบประมาณ
                  </span>
                </li>

                <li className="flex items-start hover:translate-x-1 transition-all duration-200">
                  <div className="bg-blue-600 p-2 rounded-lg mr-4 shadow-md">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="leading-relaxed">
                    ตรวจสอบคุณภาพและความปลอดภัยตามมาตรฐานวิศวกรรม
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Service Examples */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">การดำเนินงาน</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-purple-100/20 pointer-events-none"></div>
              <Image
                src="/construction4.jpg"
                alt="ผลงานก่อสร้างและต่อเติมโดย DU DEE POWER"
                width={600}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-purple-100/20 pointer-events-none"></div>
              <Image
                src="/construction2.jpg"
                alt="ผลงานก่อสร้าง Duct Bank สำหรับเดินสายไฟใต้ดิน"
                width={600}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-purple-100/20 pointer-events-none"></div>
              <Image
                src="/construction3.jpg"
                alt="ผลงานก่อสร้างโดยทีมวิศวกร DU DEE POWER"
                width={600}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-transparent to-purple-100/20 pointer-events-none"></div>
              <Image
                src="/construction5.jpg"
                alt="ผลงานก่อสร้างของ DU DEE POWER"
                width={600}
                height={400}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300 relative z-10"
              />
            </div>
          </div>
        </div>

        <ServiceCta current={PATH} />

        {/* Back to Services */}
        <div className="text-center mb-16">
          <Link
            href="/services"
            className="inline-flex items-center bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            กลับไปหน้าบริการ
          </Link>
        </div>
      </div>
    </div>
  );
}
