import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Images, MapPin } from "lucide-react";
import { type Project, projectCover, projectHref } from "@/content/portfolio";

/** การ์ดผลงาน — คลิกไปหน้ารายละเอียดโครงการ */
export default function ProjectGrid({ category, projects }: { category: string; projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Link
          key={project.slug}
          href={projectHref(category, project.slug)}
          className="group card flex flex-col transition-colors duration-300 hover:border-brand-400"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <Image
              src={projectCover(project)}
              alt={`${project.title} - ${project.description}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-0 left-0 bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white">{project.tag}</span>
            <span className="absolute right-0 bottom-0 flex items-center gap-1.5 bg-slate-950/70 px-2.5 py-1 text-xs text-white">
              <Images className="h-3.5 w-3.5" aria-hidden /> {project.photos}
            </span>
          </div>
          <div className="flex flex-1 flex-col border-t-[3px] border-transparent p-6 transition-colors group-hover:border-brand-600">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
              <span className="font-display font-semibold text-brand-600">{project.year}</span>
              {project.province && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden /> {project.province}
                </span>
              )}
            </p>
            <h3 className="mt-2 text-lg font-semibold transition-colors group-hover:text-brand-700">{project.title}</h3>
            <p className="mt-1.5 flex-1 text-slate-600">{project.description}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
              ดูรายละเอียดและรูปทั้งหมด <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
