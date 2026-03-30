"use client";
import { useState } from "react";
import type { Project, ProjectCategory } from "@/types";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";

type FilterCategory = ProjectCategory | "All";

const CATEGORIES: FilterCategory[] = [
  "All",
  "Commercial",
  "Industrial",
  "Institutional",
  "Multi-residential",
  "Residential",
];

interface ProjectsGridProps {
  projects: Project[];
}

export default function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [active, setActive] = useState<FilterCategory>("All");

  const filtered =
    active === "All" ? projects : projects.filter(p => p.category === active);

  return (
    <div>
      {/* Filter bar — sticky below fixed header (80px = top-20) */}
      <div className="sticky top-20 z-40 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto px-10 max-md:px-6">
          <div
            className="flex overflow-x-auto"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "flex-shrink-0 py-5 mr-8 text-[13px] border-none bg-transparent cursor-pointer relative whitespace-nowrap transition-colors duration-200",
                  "after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#1d1d1d] after:transition-all after:duration-300",
                  active === cat
                    ? "text-[#1d1d1d] font-medium after:w-full"
                    : "text-[#999999] hover:text-[#1d1d1d] after:w-0 hover:after:w-full"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[2px] bg-[#e2e2e2]">
        {filtered.map(project => (
          <ProjectCard key={`${project.id}-${project.slug}`} project={project} />
        ))}
      </div>
    </div>
  );
}
