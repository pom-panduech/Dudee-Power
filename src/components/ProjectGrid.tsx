import Image from "next/image";

export type Project = {
  title: string;
  description: string;
  image: string;
  category: string;
};

/** การ์ดผลงาน ใช้ร่วมกันในหน้า portfolio ย่อย */
export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {projects.map((project) => (
        <article
          key={project.title}
          className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-gray-200 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
        >
          <div className="relative h-48 mb-4">
            <Image
              src={project.image}
              alt={`${project.title} - ${project.description}`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover rounded-lg"
            />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">{project.title}</h2>
          <p className="text-gray-600 text-sm mb-4">{project.description}</p>
          <div className="text-orange-600 text-xs font-medium">{project.category}</div>
        </article>
      ))}
    </div>
  );
}
