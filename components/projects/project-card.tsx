import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "@/components/minhaz/ui";
import { ProjectInterface } from "@/config/projects";

interface ProjectCardProps {
  project: ProjectInterface;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`} className="block h-full">
      <div className="glass rounded-3xl p-8 flex flex-col h-full group cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-500">
        <div className="relative w-full h-44 mb-6 rounded-2xl overflow-hidden border border-white/10 bg-white/[0.03]">
          <Image
            src={project.companyLogoImg}
            alt={project.companyName}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        <div className="flex justify-between items-start mb-5">
          <span className="text-[10px] font-mono text-muted uppercase tracking-widest bg-white/5 px-2 py-1 rounded-md border border-white/5">
            {project.type}
          </span>
          <ArrowUpRight
            size={18}
            className="text-neutral-600 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all"
          />
        </div>
        <h3 className="text-xl font-bold mb-3 text-white">
          {project.companyName}
        </h3>
        <p className="text-muted text-sm mb-6 flex-grow leading-relaxed line-clamp-3">
          {project.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono text-muted uppercase tracking-widest px-2.5 py-1 bg-white/5 border border-white/5 rounded-full group-hover:border-white/20 group-hover:text-white transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
