import { Clock, Mail, MapPin, Siren } from "lucide-react";
import { FacebookIcon } from "@/components/ui";
import { siteConfig } from "@/lib/site";

/** แถบข้อมูลบนสุด (เดสก์ท็อป) — พื้นที่บริการ เวลาทำการ อีเมล */
export default function TopBar() {
  return (
    <div className="hidden bg-brand-950 text-[13px] text-brand-100/80 md:block">
      <div className="container-page flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            ให้บริการ กรุงเทพฯ · นนทบุรี · ปทุมธานี · สมุทรปราการ
          </span>
          <span className="hidden items-center gap-2 lg:flex">
            <Clock className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            จ.–ศ. 08:30–17:30 · ส. 09:00–12:00
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href={`mailto:${siteConfig.email}`} className="hidden items-center gap-2 transition-colors hover:text-white lg:flex">
            <Mail className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            {siteConfig.email}
          </a>
          <a
            href={siteConfig.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook DU DEE POWER"
            className="transition-colors hover:text-white"
          >
            <FacebookIcon className="h-3.5 w-3.5" />
          </a>
          <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 font-semibold text-white">
            <Siren className="h-3.5 w-3.5 text-accent-400" aria-hidden />
            ฉุกเฉิน 24 ชม.
          </a>
        </div>
      </div>
    </div>
  );
}
