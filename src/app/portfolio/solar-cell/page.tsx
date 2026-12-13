import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectGrid, { type Project } from "@/components/ProjectGrid";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, projectListJsonLd } from "@/lib/seo";

const PATH = "/portfolio/solar-cell";
const TITLE = "ผลงานติดตั้งโซล่าเซลล์";
const DESCRIPTION =
  "ผลงานติดตั้งโซล่าเซลล์ (โซลาร์เซลล์) ของ DU DEE POWER ระบบ On-Grid และ Hybrid ขนาด 5kW สำหรับบ้านจัดสรร ถึง 25kW สำหรับร้านค้า";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ["ผลงานติดตั้งโซล่าเซลล์", "โซล่าเซลล์ 5kW", "โซล่าเซลล์ Hybrid", "โซลาร์เซลล์บ้านจัดสรร"],
  image: { url: "/solar2.jpg", alt: TITLE },
});

const projects: Project[] = [
  {
    title: "โครงการติดตั้ง Solar Cell 1",
    description: "ระบบติดตั้ง Solar Cell ขนาด 5kW บ้านจัดสรร",
    image: "/solar1.jpg",
    category: "Solar Cell",
  },
  {
    title: "โครงการติดตั้ง Solar Cell 2",
    description: "ระบบ Hybrid ขนาด 5kW บ้านจัดสรร",
    image: "/solar2.jpg",
    category: "Solar Cell",
  },
  {
    title: "โครงการติดตั้ง Solar Cell 3",
    description: "ระบบ Hybrid ขนาด 25kW (Mini BigC)",
    image: "/service4.jpg",
    category: "Solar Cell",
  },
  {
    title: "โครงการติดตั้ง Solar Cell 4",
    description: "ระบบ Hybrid ขนาด 5kW บ้านจัดสรร",
    image: "/solar4.jpg",
    category: "Solar Cell",
  },
];

export default function SolarCellPortfolio() {
  return (
    <PortfolioLayout
      title={TITLE}
      path={PATH}
      intro="ตัวอย่างงานติดตั้งแผงโซล่าเซลล์และอินเวอร์เตอร์ ทั้งบ้านพักอาศัยและร้านค้า โดยทีม DU DEE POWER"
      serviceHref="/services/solarcell"
      serviceName="ติดตั้งโซล่าเซลล์"
    >
      <JsonLd data={projectListJsonLd(TITLE, PATH, projects)} />
      <ProjectGrid projects={projects} />
    </PortfolioLayout>
  );
}
