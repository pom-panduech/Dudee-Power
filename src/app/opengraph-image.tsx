import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

// รูปที่แสดงเวลาแชร์ลิงก์ลง Facebook / LINE / X (1200x630)
export const alt = "DU DEE POWER - Engineering Design & Construction: Electrical, Mechanical, Solar PV and Civil Work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const [logo, hero] = await Promise.all([
    readFile(join(process.cwd(), "public/logo.jpg")),
    readFile(join(process.cwd(), "public/projects/pole-top-pqm-zero-export/01.jpg")),
  ]);
  // ตรวจชนิดไฟล์จาก magic bytes (เผื่อไฟล์นามสกุล .jpg แต่จริงๆ เป็น PNG)
  const toDataUrl = (buf: Buffer) => {
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    return `data:${isPng ? "image/png" : "image/jpeg"};base64,${buf.toString("base64")}`;
  };
  const logoSrc = toDataUrl(logo);
  const heroSrc = toDataUrl(hero);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroSrc} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            background: "linear-gradient(90deg, rgba(23,37,84,0.95) 0%, rgba(30,58,138,0.85) 55%, rgba(30,58,138,0.35) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            color: "white",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 36 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} alt="" width={130} height={114} style={{ borderRadius: 20, background: "white" }} />
            <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>DU DEE POWER</div>
          </div>
          <div style={{ fontSize: 40, fontWeight: 600, color: "#bfdbfe", marginBottom: 16 }}>
            Electrical · Mechanical · Solar PV · Civil
          </div>
          <div style={{ fontSize: 28, color: "#e0e7ff", marginBottom: 28 }}>
            Engineering Design &amp; Construction
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            {[`Tel ${siteConfig.phoneDisplay}`].map((t) => (
              <div
                key={t}
                style={{
                  display: "flex",
                  fontSize: 30,
                  padding: "12px 26px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.15)",
                  border: "2px solid rgba(255,255,255,0.4)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size
  );
}
