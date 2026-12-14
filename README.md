# DU DEE POWER — เว็บไซต์บริษัท

เว็บไซต์ บริษัท ดู ดี พาวเวอร์ จำกัด: รับติดตั้งระบบไฟฟ้า ต่อเติมบ้าน และโซล่าเซลล์
สร้างด้วย Next.js (App Router) + Tailwind CSS

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## ตั้งค่าตอน deploy (สำคัญต่อ SEO)

| ตัวแปร | ใช้ทำอะไร |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | ไม่ต้องตั้ง ถ้าไม่ตั้ง เว็บจะใช้ `https://www.dudeepower.com` เป็นโดเมนหลัก (canonical, sitemap, Open Graph, JSON-LD) ตั้งเฉพาะตอนย้ายโดเมน |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | รหัสยืนยันเว็บจาก Google Search Console (แบบ HTML tag ใส่เฉพาะค่า content) |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | รหัสยืนยันจาก Bing Webmaster Tools (ไม่บังคับ) |

## โครงสร้าง SEO

- `src/lib/site.ts` — ข้อมูลบริษัทจุดเดียว (ชื่อ ที่อยู่ เบอร์ อีเมล เวลาทำการ พื้นที่ให้บริการ รายการบริการ) แก้ที่นี่แล้วทุกหน้าอัปเดตตาม
- `src/lib/seo.ts` — `buildMetadata()` สำหรับ title/description/canonical/OG ของแต่ละหน้า และตัวสร้าง JSON-LD (LocalBusiness, Service, BreadcrumbList, ItemList ฯลฯ)
- `src/app/sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx` — สร้าง `/sitemap.xml`, `/robots.txt`, manifest และรูปแชร์โซเชียลอัตโนมัติ
- เพิ่มหน้าใหม่: export `metadata = buildMetadata({...})` ในหน้า และเพิ่ม URL ใน `sitemap.ts` (บริการและผลงานถูกเพิ่มใน sitemap ให้อัตโนมัติ)

## แก้เนื้อหาและรูป

- **รูปสไลด์หน้าแรก** — วางรูปไว้ที่ `public/hero/` เว็บจะดึงมาเองทั้งหมด เรียงตามชื่อไฟล์ (ตั้งชื่อขึ้นต้นด้วยเลข เช่น `01-งานโซลาร์เซลล์.jpg`) ชื่อไฟล์ใช้เป็นคำอธิบายรูปด้วย ถ้าโฟลเดอร์ว่างจะใช้รูปผลงานแทน (รายละเอียดใน `src/lib/hero.ts`)
- **บริการ (ไฟฟ้าและเครื่องกล / โซลาร์เซลล์ / โยธา)** — `src/content/services.ts` (ไม่รับงาน PLC / Dashboard แล้ว)
- **ผลงาน** — `src/content/portfolio.ts` รูปของแต่ละโครงการอยู่ที่ `public/projects/<slug>/01.jpg, 02.jpg, ...` (ทุกโครงการมีหน้าของตัวเองที่ `/portfolio/<หมวด>/<slug>`)
- เนื้อหาบริการ ผลงาน และข้อมูลบริษัทอ้างอิงจาก `public/company-profile.pdf` (Company Profile 2026)

## หลัง deploy ครั้งแรก

1. ยืนยันเว็บใน Google Search Console แล้วส่ง `https://<โดเมน>/sitemap.xml`
2. สร้าง/อัปเดต Google Business Profile ให้ชื่อ ที่อยู่ เบอร์โทร ตรงกับในเว็บทุกตัวอักษร
3. ตรวจ structured data ด้วย https://search.google.com/test/rich-results
4. ตรวจรูปแชร์ด้วย https://developers.facebook.com/tools/debug/
