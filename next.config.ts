import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // ส่งรูปเป็น AVIF/WebP อัตโนมัติ ช่วยให้โหลดเร็วขึ้น (Core Web Vitals)
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // บริการ PLC / Dashboard ถูกยกเลิกแล้ว — redirect แบบถาวร (308) เพื่อไม่ให้ลิงก์เก่าเป็น 404
    return [
      { source: "/services/plcAutomation", destination: "/services", permanent: true },
      { source: "/services/monitoring", destination: "/services", permanent: true },
      { source: "/portfolio/automation", destination: "/portfolio", permanent: true },
      { source: "/portfolio/monitoring", destination: "/portfolio", permanent: true },
    ];
  },
};

export default nextConfig;
