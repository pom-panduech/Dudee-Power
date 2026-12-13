import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectGrid, { type Project } from "@/components/ProjectGrid";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, projectListJsonLd } from "@/lib/seo";

const PATH = "/portfolio/electrical";
const TITLE = "ผลงานติดตั้งระบบไฟฟ้า";
const DESCRIPTION =
  "ผลงานติดตั้งระบบไฟฟ้าของ DU DEE POWER ทั้งระบบจ่ายไฟโรงงาน ระบบส่องสว่าง ระบบ UPS สายส่งไฟฟ้าแรงสูง 22 kV และงานเปลี่ยนเบรกเกอร์ โดยทีมวิศวกรไฟฟ้า";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ["ผลงานช่างไฟฟ้า", "ติดตั้งระบบไฟฟ้าโรงงาน", "ระบบ UPS", "สายส่งไฟฟ้าแรงสูง 22 kV", "เปลี่ยนเบรกเกอร์"],
  image: { url: "/electrical1.jpg", alt: TITLE },
});

const projects: Project[] = [
  {
    title: "โครงการติดตั้งระบบไฟฟ้าโรงงาน 1",
    description: "ติดตั้งระบบจ่ายไฟ และระบบควบคุมไฟฟ้า",
    image: "/electrical1.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "โครงการติดตั้งระบบไฟฟ้าโรงงาน 2",
    description: "ระบบส่งกำลังไฟฟ้าแรงสูง",
    image: "/electrical2.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานระบบรถไฟฟ้าสายสีเหลือง",
    description: "ออกแบบและติดตั้งระบบไฟฟ้าสายสีเหลือง",
    image: "/electrical3.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานระบบรถไฟฟ้าสายสีน้ำเงิน",
    description: "ออกแบบและติดตั้งระบบไฟฟ้าสายสีน้ำเงิน",
    image: "/electrical4.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานระบบรถไฟฟ้าส่องสว่าง",
    description: "ออกแบบและติดตั้งงานระบบส่องสว่าง",
    image: "/electrical5.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานระบบ UPS",
    description: "ออกแบบและติดตั้งระบบ UPS",
    image: "/electrical6.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานระบบสายส่งไฟฟ้าแรงสูง 22 KV",
    description: "ออกแบบและติดตั้งระบบสายส่งไฟฟ้าแรงสูง 22 KV",
    image: "/electrical7.jpg",
    category: "ระบบไฟฟ้า",
  },
  {
    title: "งานเปลี่ยน Circuit Breaker",
    description: "เปลี่ยน Circuit Breaker",
    image: "/electrical8.jpg",
    category: "ระบบไฟฟ้า",
  },
];

export default function ElectricalPortfolio() {
  return (
    <PortfolioLayout
      title={TITLE}
      path={PATH}
      intro="ตัวอย่างงานติดตั้งระบบไฟฟ้าที่ทีม DU DEE POWER ส่งมอบให้ลูกค้า ทั้งโรงงาน อาคาร และโครงการขนาดใหญ่"
      serviceHref="/services/electrical"
      serviceName="ติดตั้งระบบไฟฟ้า"
    >
      <JsonLd data={projectListJsonLd(TITLE, PATH, projects)} />
      <ProjectGrid projects={projects} />
    </PortfolioLayout>
  );
}
