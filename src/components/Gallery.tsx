"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

type Photo = { src: string; alt: string };

/** แกลเลอรีรูปผลงาน: คลิกเพื่อดูรูปใหญ่ เลื่อนด้วยปุ่มลูกศร / คีย์บอร์ด ปิดด้วย Esc */
export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const count = photos.length;
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)), [count]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {photos.map((p, i) => (
          <li key={p.src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block aspect-[4/3] h-full w-full overflow-hidden bg-slate-100"
              aria-label={`ดูรูปขยาย: ${p.alt}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center bg-white/90 text-brand-700 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-4 w-4" aria-hidden />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`รูปที่ ${open + 1} จาก ${count}`}
          className="fixed inset-0 z-[70] flex flex-col bg-slate-950/95"
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 py-3 text-sm text-white/80 sm:px-6">
            <span className="font-display font-semibold">
              {open + 1} / {count}
            </span>
            <button
              type="button"
              onClick={close}
              autoFocus
              className="grid h-11 w-11 place-items-center text-white transition-colors hover:bg-white/10"
              aria-label="ปิด"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute top-1/2 left-2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-white/10 text-white transition-colors hover:bg-brand-600 sm:left-6"
                  aria-label="รูปก่อนหน้า"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute top-1/2 right-2 grid h-12 w-12 -translate-y-1/2 place-items-center bg-white/10 text-white transition-colors hover:bg-brand-600 sm:right-6"
                  aria-label="รูปถัดไป"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden />
                </button>
              </>
            )}
          </div>
          <p className="px-4 py-4 text-center text-sm text-white/80 sm:px-6">{photos[open].alt}</p>
        </div>
      )}
    </>
  );
}
