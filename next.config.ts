import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // ส่งรูปเป็น AVIF/WebP อัตโนมัติ ช่วยให้โหลดเร็วขึ้น (Core Web Vitals)
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // URL เก่าที่ย้ายหรือยกเลิกแล้ว — redirect แบบถาวร (308) เพื่อไม่ให้ลิงก์เก่าเป็น 404
    // บริการ PLC / Automation / Dashboard ยกเลิกแล้ว
    return [
      { source: "/services/plcAutomation", destination: "/services", permanent: true },
      { source: "/services/automation", destination: "/services", permanent: true },
      { source: "/services/monitoring", destination: "/services", permanent: true },
      // งานออกแบบ/เขียนแบบไฟฟ้า รวมอยู่ในบริการงานวิศวกรรมไฟฟ้าแล้ว (ตาม Company Profile 2026)
      { source: "/services/drawing", destination: "/services/electrical", permanent: true },
      { source: "/portfolio/automation", destination: "/portfolio", permanent: true },
      { source: "/portfolio/monitoring", destination: "/portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
