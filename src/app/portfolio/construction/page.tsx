import type { Metadata } from "next";
import PortfolioLayout from "@/components/PortfolioLayout";
import ProjectGrid, { type Project } from "@/components/ProjectGrid";
import JsonLd from "@/components/JsonLd";
import { buildMetadata, projectListJsonLd } from "@/lib/seo";

const PATH = "/portfolio/construction";
const TITLE = "ผลงานต่อเติมบ้านและงานก่อสร้าง";
const DESCRIPTION =
  "ผลงานรับเหมาก่อสร้างของ DU DEE POWER ทั้งงานรั้วคอนกรีตเสริมเหล็ก กำแพงกันดิน งานต่อเติมบ้านพักอาศัย และงาน Duct Bank สำหรับเดินสายไฟใต้ดิน";

export const metadata: Metadata = buildMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: PATH,
  keywords: ["ผลงานต่อเติมบ้าน", "รั้วคอนกรีต", "กำแพงกันดิน", "Duct Bank", "ผู้รับเหมาก่อสร้าง"],
  image: { url: "/construction1.jpg", alt: TITLE },
});

const projects: Project[] = [
  {
    title: "โครงการก่อสร้างรั้วคอนกรีต",
    description: "ก่อสร้างรั้วคอนกรีตเสริมเหล็ก และกำแพงกันดิน",
    image: "/construction1.jpg",
    category: "โครงการ",
  },
  {
    title: "โครงการก่อสร้าง Duct Bank",
    description: "ก่อสร้าง Duct Bank สำหรับนำสายไฟ Underground",
    image: "/construction2.jpg",
    category: "โครงการ",
  },
];

export default function ConstructionPortfolio() {
  return (
    <PortfolioLayout
      title={TITLE}
      path={PATH}
      intro="ตัวอย่างงานก่อสร้าง รั้ว กำแพงกันดิน และงานต่อเติมที่ควบคุมงานโดยทีมวิศวกรของ DU DEE POWER"
      serviceHref="/services/construction"
      serviceName="ต่อเติมบ้านและทำรั้ว"
    >
      <JsonLd data={projectListJsonLd(TITLE, PATH, projects)} />
      <ProjectGrid projects={projects} />
    </PortfolioLayout>
  );
}
