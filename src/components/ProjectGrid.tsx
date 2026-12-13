import Image from "next/image";
import type { Project } from "@/content/portfolio";

/** การ์ดผลงาน */
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <article
          key={`${project.title}-${project.image}`}
          className="group card flex flex-col transition-colors duration-300 hover:border-brand-400"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
            <Image
              src={project.image}
              alt={`${project.title} - ${project.description}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute top-0 left-0 bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white">{project.tag}</span>
          </div>
          <div className="flex flex-1 gap-4 border-t-[3px] border-transparent p-6 transition-colors group-hover:border-brand-600">
            <span className="font-display text-sm font-semibold text-slate-400">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-lg font-semibold">{project.title}</h3>
              <p className="mt-1.5 text-slate-600">{project.description}</p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
