import PageLayout from "@/components/PageLayout";
import { teamMembers, services, projectPhases, awards } from "@/lib/data";

export const metadata = {
  title: "About | CARGOarchitecture",
  description:
    "CARGOarchitecture — Architecture firm founded in 2006. Team of architects, technicians, and interior designers in Quebec City.",
};

export default function AboutPage() {
  return (
    <PageLayout>
      {/* ===== HERO ===== */}
      <section className="pt-40 pb-16 px-10 max-md:px-6 border-b border-[#e2e2e2] bg-white">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
            The Firm
          </span>
          <h1
            className="font-medium tracking-[-0.02em] leading-[1.05] text-[#1d1d1d]"
            style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
          >
            About
          </h1>
        </div>
      </section>

      {/* ===== FIRM INTRO ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start">
          <div>
            <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
              Our Story
            </span>
            <h2
              className="font-medium tracking-[-0.01em] text-[#1d1d1d] mb-8"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              CARGOarchitecture
            </h2>
            <div className="space-y-5 text-[17px] leading-[1.8] text-[#666666] max-w-prose">
              <p>
                CARGOarchitecture brings together a team of talented professionals,
                including experienced architects, specialized building technicians,
                and interior designers.
              </p>
              <p>
                The firm embodies a philosophy centered on transportation, the sharing
                of knowledge, and the movement of ideas in a common direction. The
                cargo/ship metaphor represents a system where every detail matters and
                each piece results from a thoughtful design act.
              </p>
              <p>
                Dedicated to creating high-quality, custom, and sustainable environments
                for its occupants. Founded 2006 in Toronto as CGBWstudio by
                Charles-Bernard Gagnon; relocated to Quebec City 2008; renamed
                CARGOarchitecture in 2013.
              </p>
            </div>
            <a
              href="mailto:contact@cargoarchitecture.ca"
              className="mt-10 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.1em] text-[#1d1d1d] border-b border-[#1d1d1d] pb-1 hover:opacity-60 transition-opacity no-underline"
            >
              Schedule a Meeting
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="lg:sticky lg:top-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/jdhm-ext.jpg"
              alt="JDHM project exterior"
              className="w-full aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-[#f5f5f5] border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-12">
            Services
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {services.map(service => (
              <div key={service.title}>
                <h3 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#1d1d1d] border-b border-[#e2e2e2] pb-4 mb-0">
                  {service.title}
                </h3>
                {service.items.map((item, i) => (
                  <div key={i} className="text-[14px] text-[#666] leading-[1.7] border-b border-[#e2e2e2] py-3">
                    {item}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <h3 className="text-[13px] font-medium tracking-[0.08em] uppercase text-[#1d1d1d] mb-8">
            Project Phases
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#e2e2e2]">
            {projectPhases.map(phase => (
              <div key={phase.number} className="border-b border-r border-[#e2e2e2] p-6">
                <span className="block text-[11px] font-medium tracking-[0.15em] text-[#999999] mb-2">
                  {phase.number}
                </span>
                <h4 className="text-[14px] font-medium text-[#1d1d1d] uppercase tracking-[0.05em] mb-3">
                  {phase.title}
                </h4>
                <p className="text-[14px] text-[#666] leading-[1.7]">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SUSTAINABILITY ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start">
          <div>
            <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
              Sustainability
            </span>
            <h2
              className="font-medium tracking-[-0.01em] text-[#1d1d1d] mb-8"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Life Cycle Analysis
            </h2>
            <div className="space-y-5 text-[17px] leading-[1.8] text-[#666666] mb-8">
              <p>
                Life Cycle Analysis (LCA) evaluates a building's environmental impact
                from design to demolition. It includes material extraction, manufacturing,
                transport, construction, use, and recycling.
              </p>
              <p>
                CARGOarchitecture is dedicated to sustainable building solutions,
                focusing on minimizing environmental impacts from construction to reuse.
              </p>
            </div>
            <ul className="space-y-3">
              {[
                "Reduces embodied carbon and pollutants",
                "Optimizes energy and resources",
                "Minimizes waste",
                "Ensures optimal ecological performance throughout building life and recycling",
              ].map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-[#666]">
                  <span className="w-1 h-1 rounded-full bg-[#1d1d1d] mt-2.5 flex-shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:sticky lg:top-24">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about/design-expo.jpg"
              alt="Design and sustainability"
              className="w-full aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-baseline mb-[2px] border-b border-[#e2e2e2] pb-5">
            <span className="text-[13px] font-medium tracking-[0.1em] uppercase text-[#1d1d1d]">
              The Team
            </span>
            <span className="text-[13px] text-[#999]">13 professionals</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[2px] bg-[#e2e2e2]">
            {teamMembers.map(member => (
              <div key={member.number} className="bg-white">
                <div className="overflow-hidden" style={{ aspectRatio: "2/3" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    style={{ filter: "none" }}
                  />
                </div>
                <div className="p-5">
                  <span className="block text-[11px] tracking-[0.1em] text-[#999] uppercase mb-1">
                    {member.number}
                  </span>
                  <h3 className="text-[15px] font-medium text-[#1d1d1d] leading-tight mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[12px] text-[#999] italic mb-3">{member.title}</p>
                  <p className="text-[13px] text-[#666] leading-[1.6]">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AWARDS ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-[#f5f5f5]">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-12">
            Distinctions
          </span>
          <div className="border-t border-[#e2e2e2]">
            {awards.map((award, i) => (
              <div key={i} className="flex gap-6 py-4 border-b border-[#e2e2e2] items-start">
                <span className="text-[13px] text-[#999] w-12 flex-shrink-0 pt-0.5">
                  {award.year}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] font-medium text-[#1d1d1d] mb-0.5">
                    {award.project}
                  </p>
                  <p className="text-[13px] text-[#666]">{award.award}</p>
                </div>
                {award.type === "winner" && (
                  <span className="text-[11px] text-[#1d1d1d] font-medium flex-shrink-0 pt-0.5">
                    ★
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
