import Link from "next/link";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card block bg-white overflow-hidden group no-underline text-inherit"
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: "3/2" }}>
        <img
          src={project.imageUrl}
          alt={project.name}
          className="project-card-image w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300">
          <span className="absolute top-4 left-4 text-[10px] font-medium tracking-[0.12em] uppercase text-white bg-black/50 px-2.5 py-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {project.category}
          </span>
        </div>
      </div>
      <div className="px-5 py-4 bg-white">
        <h3 className="text-[13px] font-medium text-[#1d1d1d] uppercase tracking-[0.02em] leading-tight mb-1.5">
          {project.name}
        </h3>
        <div className="flex gap-2 text-[11px] text-[#999999] items-center">
          <span>{project.year}</span>
          <span className="opacity-40">·</span>
          <span>{project.location}</span>
        </div>
      </div>
    </Link>
  );
}
