import Link from "next/link";
import { allProjects } from "@/lib/data";
import ProjectsGrid from "@/components/ProjectsGrid";
import PageLayout from "@/components/PageLayout";

export const metadata = {
  title: "Projects | CARGOarchitecture",
  description:
    "Explore our portfolio of residential, commercial, institutional, and multi-residential architectural projects.",
};

export default function ProjectsPage() {
  return (
    <PageLayout>
      {/* Hero */}
      <section className="pt-40 pb-20 px-10 max-md:px-6 border-b border-[#e2e2e2] bg-white">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
            Portfolio
          </span>
          <h1
            className="font-medium tracking-[-0.02em] leading-[1.05] text-[#1d1d1d] mb-8"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Your project starts here
          </h1>
          <Link
            href="/#contact-form"
            className="inline-flex items-center gap-2 bg-[#1d1d1d] text-white px-8 py-3.5 text-[13px] uppercase tracking-[0.1em] no-underline hover:bg-[#333] transition-colors"
          >
            Start a Project
          </Link>
        </div>
      </section>

      {/* Filterable grid */}
      <ProjectsGrid projects={allProjects} />
    </PageLayout>
  );
}
