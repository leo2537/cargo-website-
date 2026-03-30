import Link from "next/link";
import { featuredProjects } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import PageLayout from "@/components/PageLayout";

export default function Home() {
  return (
    <PageLayout>
      {/* ===== HERO ===== */}
      <section className="pt-40 pb-20 px-10 max-md:px-6 border-b border-[#e2e2e2] bg-white">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
            Start a Project
          </span>
          <h1
            className="font-medium tracking-[-0.02em] leading-[1.05] text-[#1d1d1d] mb-8"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
          >
            Start a Project
          </h1>
          <p className="text-[18px] leading-[1.7] text-[#666666] max-w-[560px] mb-10">
            Collection of this information is the first step in an architectural project.
            We invite you to fill out the form or schedule an appointment with us.
          </p>
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.1em] text-[#1d1d1d] border-b border-[#1d1d1d] pb-1 hover:opacity-60 transition-opacity no-underline"
          >
            Fill out the form
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </a>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-baseline border-b border-[#e2e2e2] pb-5 mb-[2px]">
            <span className="text-[13px] font-medium tracking-[0.1em] uppercase text-[#1d1d1d]">
              Selected Projects
            </span>
            <Link
              href="/projects"
              className="text-[13px] text-[#999999] hover:text-[#1d1d1d] transition-colors flex items-center gap-1 no-underline"
            >
              View all
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[2px] bg-[#e2e2e2]">
            {featuredProjects.map(project => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="project-card block bg-white overflow-hidden group no-underline text-inherit"
              >
                <div className="relative overflow-hidden" style={{ aspectRatio: "3/2" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.imageUrl}
                    alt={project.name}
                    className="project-card-image w-full h-full object-cover object-center"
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
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section id="contact-form" className="bg-[#f5f5f5] px-10 max-md:px-6 py-20">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-4">
            Contact
          </span>
          <h2
            className="font-medium tracking-[-0.015em] text-[#1d1d1d] mb-4"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
          >
            Your project starts here
          </h2>
          <p className="text-[15px] text-[#666666] mb-12">
            Or{" "}
            <a
              href="mailto:contact@cargoarchitecture.ca"
              className="text-[#1d1d1d] underline underline-offset-2 hover:opacity-60 transition-opacity"
            >
              schedule a meeting
            </a>{" "}
            with us.
          </p>
          <ContactForm />
        </div>
      </section>
    </PageLayout>
  );
}
