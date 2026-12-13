export type Project = {
  title: string;
  description: string;
  image: string;
  tag: string;
};

export type PortfolioCategory = {
  slug: string;
  title: string;
  shortTitle: string;
  intro: string;
  cover: string;
  serviceHref: string;
  serviceName: string;
  projects: Project[];
  seo: { description: string; keywords: string[]; image: string };
};

export const portfolio: PortfolioCategory[] = [
  {
    slug: "electrical",
    title: "ผลงานติดตั้งระบบไฟฟ้า",
    shortTitle: "ระบบไฟฟ้า",
    intro: "ตัวอย่างงานติดตั้งระบบไฟฟ้าที่ทีม DU DEE POWER ส่งมอบให้ลูกค้า ทั้งโรงงาน อาคาร และโครงการขนาดใหญ่",
    cover: "/electrical1.jpg",
    serviceHref: "/services/electrical",
    serviceName: "ติดตั้งระบบไฟฟ้า",
    projects: [
      { title: "ระบบไฟฟ้าโรงงาน 1", description: "ติดตั้งระบบจ่ายไฟ และระบบควบคุมไฟฟ้า", image: "/electrical1.jpg", tag: "โรงงาน" },
      { title: "ระบบไฟฟ้าโรงงาน 2", description: "ระบบส่งกำลังไฟฟ้าแรงสูง", image: "/electrical2.jpg", tag: "โรงงาน" },
      { title: "งานระบบรถไฟฟ้าสายสีเหลือง", description: "ออกแบบและติดตั้งระบบไฟฟ้า", image: "/electrical3.jpg", tag: "โครงการขนาดใหญ่" },
      { title: "งานระบบรถไฟฟ้าสายสีน้ำเงิน", description: "ออกแบบและติดตั้งระบบไฟฟ้า", image: "/electrical4.jpg", tag: "โครงการขนาดใหญ่" },
      { title: "งานระบบส่องสว่าง", description: "ออกแบบและติดตั้งงานระบบส่องสว่าง", image: "/electrical5.jpg", tag: "ระบบแสงสว่าง" },
      { title: "งานระบบ UPS", description: "ออกแบบและติดตั้งระบบ UPS", image: "/electrical6.jpg", tag: "ระบบสำรองไฟ" },
      { title: "สายส่งไฟฟ้าแรงสูง 22 kV", description: "ออกแบบและติดตั้งระบบสายส่งไฟฟ้าแรงสูง 22 kV", image: "/electrical7.jpg", tag: "แรงสูง" },
      { title: "งานเปลี่ยน Circuit Breaker", description: "เปลี่ยน Circuit Breaker", image: "/electrical8.jpg", tag: "ซ่อมบำรุง" },
    ],
    seo: {
      description:
        "ผลงานติดตั้งระบบไฟฟ้าของ DU DEE POWER ทั้งระบบจ่ายไฟโรงงาน ระบบส่องสว่าง ระบบ UPS สายส่งไฟฟ้าแรงสูง 22 kV และงานเปลี่ยนเบรกเกอร์ โดยทีมวิศวกรไฟฟ้า",
      keywords: ["ผลงานช่างไฟฟ้า", "ติดตั้งระบบไฟฟ้าโรงงาน", "ระบบ UPS", "สายส่งไฟฟ้าแรงสูง 22 kV", "เปลี่ยนเบรกเกอร์"],
      image: "/electrical1.jpg",
    },
  },
  {
    slug: "construction",
    title: "ผลงานต่อเติมบ้านและงานก่อสร้าง",
    shortTitle: "ต่อเติมบ้านและก่อสร้าง",
    intro: "ตัวอย่างงานก่อสร้าง รั้ว กำแพงกันดิน และงานต่อเติม ที่ควบคุมงานโดยทีมวิศวกรของ DU DEE POWER",
    cover: "/construction1.jpg",
    serviceHref: "/services/construction",
    serviceName: "ต่อเติมบ้านและทำรั้ว",
    projects: [
      { title: "ก่อสร้างรั้วคอนกรีต", description: "ก่อสร้างรั้วคอนกรีตเสริมเหล็ก และกำแพงกันดิน", image: "/construction1.jpg", tag: "รั้ว / กำแพงกันดิน" },
      { title: "ก่อสร้าง Duct Bank", description: "ก่อสร้าง Duct Bank สำหรับนำสายไฟ Underground", image: "/construction2.jpg", tag: "งานโยธา" },
    ],
    seo: {
      description:
        "ผลงานรับเหมาก่อสร้างของ DU DEE POWER ทั้งงานรั้วคอนกรีตเสริมเหล็ก กำแพงกันดิน งานต่อเติมบ้านพักอาศัย และงาน Duct Bank สำหรับเดินสายไฟใต้ดิน",
      keywords: ["ผลงานต่อเติมบ้าน", "รั้วคอนกรีต", "กำแพงกันดิน", "Duct Bank", "ผู้รับเหมาก่อสร้าง"],
      image: "/construction1.jpg",
    },
  },
  {
    slug: "solar-cell",
    title: "ผลงานติดตั้งโซล่าเซลล์",
    shortTitle: "โซล่าเซลล์",
    intro: "ตัวอย่างงานติดตั้งแผงโซล่าเซลล์และอินเวอร์เตอร์ ทั้งบ้านพักอาศัยและร้านค้า โดยทีม DU DEE POWER",
    cover: "/solar1.jpg",
    serviceHref: "/services/solarcell",
    serviceName: "ติดตั้งโซล่าเซลล์",
    projects: [
      { title: "Solar Cell 5kW บ้านจัดสรร", description: "ระบบติดตั้ง Solar Cell ขนาด 5kW", image: "/solar1.jpg", tag: "บ้านพักอาศัย" },
      { title: "Hybrid 5kW บ้านจัดสรร", description: "ระบบ Hybrid ขนาด 5kW", image: "/solar2.jpg", tag: "บ้านพักอาศัย" },
      { title: "Hybrid 25kW ร้านค้า", description: "ระบบ Hybrid ขนาด 25kW (Mini BigC)", image: "/service4.jpg", tag: "ธุรกิจ" },
      { title: "Hybrid 5kW บ้านจัดสรร", description: "ระบบ Hybrid ขนาด 5kW", image: "/solar4.jpg", tag: "บ้านพักอาศัย" },
    ],
    seo: {
      description:
        "ผลงานติดตั้งโซล่าเซลล์ (โซลาร์เซลล์) ของ DU DEE POWER ระบบ On-Grid และ Hybrid ขนาด 5kW สำหรับบ้านจัดสรร ถึง 25kW สำหรับร้านค้า",
      keywords: ["ผลงานติดตั้งโซล่าเซลล์", "โซล่าเซลล์ 5kW", "โซล่าเซลล์ Hybrid", "โซลาร์เซลล์บ้านจัดสรร"],
      image: "/solar2.jpg",
    },
  },
];

export const getPortfolio = (slug: string) => portfolio.find((p) => p.slug === slug);
