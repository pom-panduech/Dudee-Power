"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { HeroSlide } from "@/lib/hero";

/** สไลด์รูปหน้าแรก: เปลี่ยนรูปอัตโนมัติแบบ crossfade หยุดเมื่อเอาเมาส์ชี้ / โฟกัส และกดเลือกรูปเองได้ */
export default function HeroSlider({
  slides,
  interval = 5000,
  children,
}: {
  slides: HeroSlide[];
  interval?: number;
  children?: React.ReactNode;
}) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [stopped, setStopped] = useState(false);
  const count = slides.length;
  const go = (i: number) => setIndex(((i % count) + count) % count);

  useEffect(() => {
    if (count < 2 || hovered || stopped) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(t);
  }, [index, count, hovered, stopped, interval]);

  return (
    <div
      className="absolute inset-0 overflow-hidden bg-brand-900"
      role="region"
      aria-roledescription="carousel"
      aria-label="ภาพผลงาน DU DEE POWER"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      // หยุดเฉพาะตอนใช้คีย์บอร์ดโฟกัส (คลิกด้วยเมาส์แล้วต้องเล่นต่อเมื่อเอาเมาส์ออก)
      onFocus={(e) => e.target.matches(":focus-visible") && setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <div
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} จาก ${count}`}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${active ? "opacity-100" : "opacity-0"}`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className={`object-cover transition-transform duration-[6000ms] ease-out ${active ? "scale-100" : "scale-105"}`}
            />
          </div>
        );
      })}

      {children}

      {count > 1 && (
        <>
          <div className="absolute top-4 right-4 z-10 flex gap-1.5">
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="grid h-10 w-10 place-items-center bg-slate-950/45 text-white backdrop-blur-sm transition-colors hover:bg-brand-600"
              aria-label="รูปก่อนหน้า"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setStopped((v) => !v)}
              className="grid h-10 w-10 place-items-center bg-slate-950/45 text-white backdrop-blur-sm transition-colors hover:bg-brand-600"
              aria-label={stopped ? "เล่นสไลด์อัตโนมัติ" : "หยุดสไลด์อัตโนมัติ"}
            >
              {stopped ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="grid h-10 w-10 place-items-center bg-slate-950/45 text-white backdrop-blur-sm transition-colors hover:bg-brand-600"
              aria-label="รูปถัดไป"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="absolute top-4 left-4 z-10 flex h-10 items-center gap-1.5 bg-slate-950/45 px-3 backdrop-blur-sm sm:top-auto sm:right-4 sm:bottom-4 sm:left-auto sm:h-auto sm:py-2.5">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`ไปที่รูปที่ ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-1.5 transition-all duration-300 ${i === index ? "w-7 bg-white" : "w-3 bg-white/45 hover:bg-white/80"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
