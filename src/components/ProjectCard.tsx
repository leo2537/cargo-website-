import Link from "next/link";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const desc = project.description ?? project.location;

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="project-card block bg-white overflow-hidden group no-underline text-inherit"
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: "3/2" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.imageUrl}
          alt={project.name}
          className="project-card-image w-full h-full object-cover object-center"
          loading="lazy"
        />
        {/* Blur hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <div style={{
            background: "rgba(255,255,255,0.25)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "1.5rem",
            maxWidth: "80%",
            border: "1px solid rgba(255,255,255,0.4)",
          }}>
            <p style={{
              color: "#fff",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: "0.5rem",
            }}>{project.category}</p>
            <p style={{
              color: "#fff",
              fontSize: "0.75rem",
              lineHeight: 1.5,
            }}>{desc}</p>
          </div>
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
