/**
 * ผลงานทั้งหมด — อ้างอิงจาก Company Profile 2026 (public/company-profile.pdf) หัวข้อ 05 Project References
 * รูปของแต่ละโครงการอยู่ที่ public/projects/<slug>/01.jpg, 02.jpg, ...
 * เพิ่มผลงานใหม่: ใส่รูปในโฟลเดอร์ใหม่ แล้วเพิ่ม object ในหมวดที่ตรงกัน (เรียงจากปีล่าสุด)
 */

export type CategorySlug = "solar-cell" | "electrical" | "construction";

export type Project = {
  slug: string;
  year: number;
  /** ชื่อผลงานภาษาไทย */
  title: string;
  /** ชื่อผลงานภาษาอังกฤษ (ตาม Company Profile) */
  titleEn: string;
  description: string;
  tag: string;
  province?: string;
  client?: string;
  duration?: string;
  /** จำนวนรูปใน public/projects/<slug>/ */
  photos: number;
  /** ลำดับรูปที่ใช้เป็นภาพปก (เริ่มที่ 1) */
  cover?: number;
};

export type PortfolioCategory = {
  slug: CategorySlug;
  title: string;
  shortTitle: string;
  titleEn: string;
  intro: string;
  /** ภาพปกของหมวด */
  cover: string;
  serviceHref: string;
  serviceName: string;
  projects: Project[];
  seo: { description: string; keywords: string[] };
};

/** path รูปที่ n ของโครงการ */
export const projectImage = (slug: string, n: number) => `/projects/${slug}/${String(n).padStart(2, "0")}.jpg`;
export const projectCover = (p: Project) => projectImage(p.slug, p.cover ?? 1);
export const projectImages = (p: Project) => Array.from({ length: p.photos }, (_, i) => projectImage(p.slug, i + 1));

export const portfolio: PortfolioCategory[] = [
  {
    slug: "solar-cell",
    title: "ผลงานติดตั้งโซลาร์เซลล์",
    shortTitle: "โซลาร์เซลล์",
    titleEn: "Solar PV",
    intro: "งานออกแบบ ติดตั้ง และซ่อมบำรุงระบบโซลาร์เซลล์ ตั้งแต่บ้านพักอาศัย 5 kW ร้านค้า จนถึงอาคารขนาด 100 kWp",
    cover: "/projects/solar-10kw-rooftop/01.jpg",
    serviceHref: "/services/solarcell",
    serviceName: "โซลาร์เซลล์และ EV Charger",
    seo: {
      description:
        "ผลงานติดตั้งโซลาร์เซลล์ของ DU DEE POWER Solar Rooftop 5 kW ถึง 100 kWp ระบบ Hybrid พร้อมแบตเตอรี่ และงานซ่อมบำรุง O&M สำหรับบ้าน ร้านค้า และอาคาร",
      keywords: ["ผลงานติดตั้งโซลาร์เซลล์", "Solar Rooftop", "โซลาร์เซลล์ Hybrid", "โซลาร์เซลล์บ้าน", "ซ่อมบำรุงโซลาร์เซลล์"],
    },
    projects: [
      {
        slug: "solar-100kwp-rooftop",
        year: 2026,
        title: "ระบบโซลาร์เซลล์บนดาดฟ้าอาคาร 100 kWp",
        titleEn: "100 kWp Rooftop Solar System",
        description:
          "งานออกแบบและติดตั้งระบบโซลาร์เซลล์ขนาด 100 kWp บนดาดฟ้าอาคาร ตั้งแต่ออกแบบ Layout แผง โครงสร้างรองรับ และ Single Line Diagram",
        tag: "อาคาร",
        photos: 4,
        cover: 4,
      },
      {
        slug: "solar-10kw-rooftop",
        year: 2026,
        title: "ระบบโซลาร์เซลล์บนดาดฟ้าอาคาร 10 kW",
        titleEn: "10 kW Rooftop Solar System",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์ขนาด 10 kW บนดาดฟ้าอาคาร",
        tag: "อาคาร",
        photos: 5,
      },
      {
        slug: "solar-10kw-hybrid-battery",
        year: 2026,
        title: "โซลาร์เซลล์บ้าน 10 kW พร้อม Hybrid Inverter และแบตเตอรี่",
        titleEn: "10 kW Residential Solar with Hybrid Inverter & Battery",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคาบ้าน พร้อมระบบ Hybrid Inverter และแบตเตอรี่ 21 kW",
        tag: "บ้านพักอาศัย",
        province: "กรุงเทพฯ",
        photos: 3,
      },
      {
        slug: "solar-17kwp-overwash",
        year: 2026,
        title: "โซลาร์เซลล์บนหลังคา 17 kWp ร้าน Overwash",
        titleEn: "17 kWp Rooftop Solar — Overwash",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคา ร้าน Overwash",
        tag: "ธุรกิจ",
        province: "กรุงเทพฯ",
        photos: 3,
      },
      {
        slug: "solar-rooftop-om",
        year: 2026,
        title: "ซ่อมบำรุงระบบโซลาร์รูฟท็อป (O&M)",
        titleEn: "Solar Rooftop Maintenance (O&M)",
        description: "งานซ่อมบำรุงระบบโซลาร์เซลล์ ซ่อมรอยรั่วหลังคา ซีลรอบ Ventilator และงานท่อน้ำ HDPE",
        tag: "ซ่อมบำรุง",
        province: "สมุทรสาคร",
        client: "บริษัท อิเรเดียนโซล่าร์ จำกัด (Irradiant Solar)",
        photos: 8,
        cover: 2,
      },
      {
        slug: "solar-27kwp-mini-big-c",
        year: 2025,
        title: "โซลาร์เซลล์บนหลังคา 27.3 kWp มินิบิ๊กซี",
        titleEn: "27.3 kWp Rooftop Solar — Mini Big C",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคา มินิบิ๊กซี",
        tag: "ธุรกิจ",
        province: "กรุงเทพฯ",
        photos: 3,
      },
      {
        slug: "solar-5kw-residential-pathum-thani",
        year: 2025,
        title: "โซลาร์เซลล์บ้านพักอาศัย 5 kW ปทุมธานี",
        titleEn: "5 kW Residential Rooftop Solar",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคาบ้าน",
        tag: "บ้านพักอาศัย",
        province: "ปทุมธานี",
        photos: 5,
      },
      {
        slug: "solar-5kw-residential-bangkok",
        year: 2025,
        title: "โซลาร์เซลล์บ้านพักอาศัย 5 kW กรุงเทพฯ",
        titleEn: "5 kW Residential Rooftop Solar",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคาบ้าน",
        tag: "บ้านพักอาศัย",
        province: "กรุงเทพฯ",
        photos: 5,
      },
      {
        slug: "solar-10kw-residential",
        year: 2025,
        title: "โซลาร์เซลล์บ้านพักอาศัย 10 kW",
        titleEn: "10 kW Residential Rooftop Solar",
        description: "งานออกแบบและติดตั้งระบบโซลาร์เซลล์บนหลังคาบ้าน",
        tag: "บ้านพักอาศัย",
        province: "กรุงเทพฯ",
        photos: 5,
      },
    ],
  },
  {
    slug: "electrical",
    title: "ผลงานติดตั้งระบบไฟฟ้า",
    shortTitle: "ระบบไฟฟ้า",
    titleEn: "Electrical Installation",
    intro: "งานระบบไฟฟ้าแรงต่ำและแรงสูง 22 kV ตู้ MDB ระบบกราวด์ ระบบไฟฟ้าสถานีชาร์จ EV และระบบแสงสว่าง สำหรับโรงงาน อาคาร และโครงการขนาดใหญ่",
    cover: "/projects/lv-system-mrt-orange-line/01.jpg",
    serviceHref: "/services/electrical",
    serviceName: "งานวิศวกรรมไฟฟ้าและเครื่องกล",
    seo: {
      description:
        "ผลงานระบบไฟฟ้าของ DU DEE POWER ไฟฟ้าแรงต่ำรถไฟฟ้าสายสีส้ม กราวด์สถานีไฟฟ้าย่อย 22 kV ย้ายตู้ MDB Active Harmonic Filter และระบบไฟฟ้าสถานีชาร์จ EV",
      keywords: ["ผลงานติดตั้งระบบไฟฟ้า", "ระบบไฟฟ้าแรงต่ำ", "ระบบไฟฟ้า 22 kV", "ย้ายตู้ MDB", "Active Harmonic Filter", "ระบบไฟฟ้าสถานีชาร์จ EV"],
    },
    projects: [
      {
        slug: "lv-system-mrt-orange-line",
        year: 2026,
        title: "ระบบไฟฟ้าแรงต่ำ รถไฟฟ้าสายสีส้ม (MRT Orange Line)",
        titleEn: "LV System Installation — MRT Orange Line",
        description: "งานติดตั้งระบบไฟฟ้าแรงต่ำ งานเดินรางและลากสาย",
        tag: "โครงการขนาดใหญ่",
        province: "กรุงเทพฯ",
        photos: 9,
      },
      {
        slug: "hdpe-conduit-dc-cabling",
        year: 2026,
        title: "ท่อ HDPE ใต้ดินและสาย DC สำหรับอินเวอร์เตอร์โซลาร์",
        titleEn: "HDPE Underground Conduit & DC Cabling for Solar Inverters",
        description: "งานติดตั้งท่อ HDPE ใต้ดิน และลากสาย DC สำหรับอินเวอร์เตอร์",
        tag: "โรงงาน",
        province: "สมุทรปราการ",
        client: "บริษัท อิเรเดียนโซล่าร์ จำกัด (Irradiant Solar)",
        duration: "1 เดือน",
        photos: 7,
        cover: 4,
      },
      {
        slug: "active-harmonic-filter",
        year: 2026,
        title: "ติดตั้ง Active Harmonic Filter (AHF 150A)",
        titleEn: "Active Harmonic Filter (AHF 150A) Installation",
        description: "งานติดตั้งเครื่องกรองฮาร์มอนิก (Active Harmonic Filter) ในห้อง MDB",
        tag: "คุณภาพไฟฟ้า",
        province: "นนทบุรี",
        photos: 6,
      },
      {
        slug: "forklift-ev-charger-power",
        year: 2026,
        title: "ระบบไฟฟ้าแท่นชาร์จรถโฟล์คลิฟต์ (EV Charger)",
        titleEn: "Power Supply for Forklift EV Chargers",
        description:
          "งานลากสายเมน เข้าสายตู้ไฟ และติดตั้ง Power Plug สำหรับแท่นชาร์จรถโฟล์คลิฟต์ (EV Charger) พร้อมทดสอบค่าความเป็นฉนวนและแรงดัน",
        tag: "โรงงาน",
        province: "ระยอง",
        photos: 9,
      },
      {
        slug: "grounding-22kv-substation",
        year: 2026,
        title: "ระบบกราวด์สถานีไฟฟ้าย่อย 22 kV",
        titleEn: "Grounding System for New 22 kV Substation",
        description: "งานติดตั้งระบบกราวด์ และเชื่อมต่อสายกราวด์ด้วย Exothermic Welding สำหรับสถานีไฟฟ้าย่อย 22 kV",
        tag: "แรงสูง",
        province: "ระยอง",
        client: "Thai Meidensha Co., Ltd. (ผู้รับจ้างหลัก)",
        photos: 9,
        cover: 6,
      },
      {
        slug: "mdb-relocation",
        year: 2026,
        title: "รื้อและย้ายตู้ MDB",
        titleEn: "MDB Relocation",
        description:
          "งานรื้อและย้ายตู้ MDB ไปยังตำแหน่งใหม่ ยกตู้ขึ้นชั้นลอยด้วยเครนขนาดเล็ก เดินสายเมน เข้าสายบัสบาร์ และทดสอบค่าความเป็นฉนวน",
        tag: "โรงงาน",
        province: "พระนครศรีอยุธยา",
        photos: 9,
      },
      {
        slug: "pole-top-pqm-zero-export",
        year: 2026,
        title: "อุปกรณ์หัวเสา 22 kV และตู้ PQM สำหรับระบบ Zero Export",
        titleEn: "22 kV Pole-top Equipment & PQM for Solar Zero Export",
        description:
          "งานติดตั้งอุปกรณ์หัวเสา 22 kV และตู้ PQM มิเตอร์ต้นทางสำหรับระบบ Zero Export ของโซลาร์เซลล์ ติดตั้ง Power Quality Meter, Fiber Optic Converter (RS485) และทดสอบลำดับเฟส",
        tag: "แรงสูง",
        client: "กรุงเทพน้ำทิพย์",
        photos: 9,
      },
      {
        slug: "lv-system-factory",
        year: 2025,
        title: "ระบบไฟฟ้าแรงต่ำสำหรับโรงงาน",
        titleEn: "LV System Installation for Factory",
        description: "งานติดตั้งระบบไฟฟ้าแรงต่ำสำหรับโรงงาน งานเดินรางและลากสายเข้าเครื่องจักร",
        tag: "โรงงาน",
        province: "ชัยนาท",
        photos: 9,
        cover: 3,
      },
      {
        slug: "warehouse-lighting-cpf",
        year: 2025,
        title: "ระบบแสงสว่างคลังสินค้า CPF",
        titleEn: "Warehouse Lighting Installation — CPF",
        description: "งานติดตั้งระบบแสงสว่างสำหรับคลังสินค้า CPF",
        tag: "ระบบแสงสว่าง",
        province: "กรุงเทพฯ",
        photos: 5,
      },
      {
        slug: "ups-power-rasa-one",
        year: 2025,
        title: "ระบบไฟฟ้าสำหรับ UPS อาคารรสาวัน",
        titleEn: "LV Supply for UPS — Rasa One",
        description: "งานติดตั้งระบบไฟฟ้าสำหรับ UPS อาคารรสาวัน ชั้น 18–19",
        tag: "อาคาร",
        province: "กรุงเทพฯ",
        photos: 4,
        cover: 3,
      },
      {
        slug: "ev-charging-station",
        year: 2025,
        title: "ระบบไฟฟ้าสถานีชาร์จรถยนต์ไฟฟ้า",
        titleEn: "EV Charging Station Electrical System",
        description: "งานออกแบบและติดตั้งระบบไฟฟ้าสถานีชาร์จรถยนต์ไฟฟ้า",
        tag: "EV Charger",
        province: "ชลบุรี",
        photos: 8,
      },
    ],
  },
  {
    slug: "construction",
    title: "ผลงานออกแบบและก่อสร้างโยธา",
    shortTitle: "งานโยธาและต่อเติม",
    titleEn: "Civil Design & Construction",
    intro: "งานรีโนเวทบ้าน ออกแบบอาคารพาณิชย์ เปลี่ยนหลังคาเมทัลชีต งานซ่อมแซมและทำรั้ว และงาน Duct Bank ใต้ดินสำหรับระบบไฟฟ้า",
    cover: "/projects/u-park-commercial-design/01.jpg",
    serviceHref: "/services/construction",
    serviceName: "งานออกแบบและก่อสร้างโยธา",
    seo: {
      description:
        "ผลงานโยธาของ DU DEE POWER รีโนเวทบ้าน ออกแบบอาคารพาณิชย์ เปลี่ยนหลังคาเมทัลชีตโรงงาน ซ่อมรอยร้าว ทำรั้ว และ Duct Bank ใต้ดินสำหรับระบบไฟฟ้า 22 kV",
      keywords: ["ผลงานรีโนเวทบ้าน", "ออกแบบอาคารพาณิชย์", "เปลี่ยนหลังคาเมทัลชีต", "ทำรั้ว", "Duct Bank"],
    },
    projects: [
      {
        slug: "house-renovation",
        year: 2026,
        title: "รีโนเวทบ้าน",
        titleEn: "House Renovation",
        description: "งานรีโนเวทบ้าน งานผนังเบา งานเดินท่อและระบบไฟฟ้า งานปูพื้น และบันไดปูกระเบื้องลายไม้",
        tag: "บ้านพักอาศัย",
        province: "กรุงเทพฯ",
        duration: "2 เดือน",
        photos: 9,
        cover: 2,
      },
      {
        slug: "u-park-commercial-design",
        year: 2026,
        title: "ออกแบบอาคารพาณิชย์ ยูปาร์ค (U Park)",
        titleEn: "Commercial Building Design — U Park",
        description: "งานออกแบบร้านค้า อาคารพาณิชย์ ยูปาร์ค ภาพ 3D แปลน รูปด้าน รูปตัด และรายละเอียดงาน Facade",
        tag: "งานออกแบบ",
        province: "ปทุมธานี",
        photos: 7,
      },
      {
        slug: "roof-replacement-ice-factory",
        year: 2026,
        title: "เปลี่ยนหลังคาเมทัลชีต โรงงานน้ำแข็ง",
        titleEn: "Roof Replacement — Ice Factory",
        description: "งานเปลี่ยนหลังคาเมทัลชีตใหม่ โรงงานน้ำแข็ง",
        tag: "โรงงาน",
        province: "นครปฐม",
        photos: 6,
        cover: 2,
      },
      {
        slug: "interior-repair-construction",
        year: 2025,
        title: "ซ่อมแซมรอยร้าว งานก่อสร้าง และงานทำรั้ว",
        titleEn: "Interior Repair & Construction Work",
        description: "งานแก้ไขรอยร้าวภายในและภายนอก งานคอนโด งานก่อสร้าง และงานทำรั้ว",
        tag: "ซ่อมแซม / รั้ว",
        province: "ชลบุรี",
        photos: 9,
        cover: 3,
      },
      {
        slug: "underground-duct-bank-22kv",
        year: 2025,
        title: "Duct Bank ใต้ดินและบ่อพัก (Handhold) ระบบไฟฟ้า 22 kV",
        titleEn: "22 kV Underground Duct Bank & Handhold",
        description: "งานก่อสร้าง Duct Bank ใต้ดินและบ่อพัก (Handhold) สำหรับระบบไฟฟ้า 22 kV",
        tag: "งานโยธาไฟฟ้า",
        province: "อุดรธานี",
        photos: 9,
      },
    ],
  },
];

export const getPortfolio = (slug: string) => portfolio.find((p) => p.slug === slug);

export const getProject = (category: string, project: string) => {
  const c = getPortfolio(category);
  const p = c?.projects.find((x) => x.slug === project);
  return c && p ? { category: c, project: p } : undefined;
};

export const projectHref = (category: string, project: string) => `/portfolio/${category}/${project}`;

/** ผลงานทั้งหมด (พร้อมหมวด) เรียงตามลำดับใน Company Profile */
export const allProjects = portfolio.flatMap((c) => c.projects.map((p) => ({ ...p, category: c })));

export const totalProjects = allProjects.length;

/** จำนวนจังหวัดที่มีผลงาน */
export const provincesWithProjects = Array.from(
  new Set(allProjects.map((p) => p.province).filter((p): p is string => Boolean(p)))
);
