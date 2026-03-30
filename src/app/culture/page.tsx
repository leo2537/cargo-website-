import PageLayout from "@/components/PageLayout";
import { cultureAdvantages, cultureTrips } from "@/lib/data";

export const metadata = {
  title: "Culture | CARGOarchitecture",
  description: "Our culture of collaboration, research, and continuous improvement.",
};

export default function CulturePage() {
  return (
    <PageLayout>
      {/* ===== HERO ===== */}
      <section className="pt-40 pb-16 px-10 max-md:px-6 border-b border-[#e2e2e2] bg-white">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
            Our Culture
          </span>
          <h1
            className="font-medium tracking-[-0.02em] leading-[1.05] text-[#1d1d1d]"
            style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
          >
            Culture
          </h1>
        </div>
      </section>

      {/* ===== INTRO ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-16 items-start">
          <div>
            <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
              Who We Are
            </span>
            <h2
              className="font-medium tracking-[-0.01em] text-[#1d1d1d] mb-8"
              style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
            >
              Collaboration, kindness, and excellence
            </h2>
            <div className="space-y-5 text-[17px] leading-[1.8] text-[#666666]">
              <p>
                At CARGOarchitecture, collaboration, kindness, and excellence unite us.
                Tasks are shared based on strengths, creating projects that connect ideas,
                people, and communities.
              </p>
              <p>
                We cultivate a culture focused on collaboration, knowledge sharing, and
                continuous improvement. Through a collegial atmosphere and regular
                roundtables, each member enriches projects with dynamic interactions.
              </p>
            </div>
          </div>
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/culture/bureau.jpg"
              alt="CARGOarchitecture office"
              className="w-full aspect-square object-cover"
            />
          </div>
        </div>
      </section>

      {/* ===== ADVANTAGES ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-[#f5f5f5] border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-12">
            Our Advantages
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[2px] bg-[#e2e2e2]">
            {cultureAdvantages.map((adv, i) => (
              <div key={i} className="bg-white p-7">
                <span className="block text-[11px] tracking-[0.1em] text-[#999] uppercase mb-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[16px] font-medium text-[#1d1d1d] mb-3 leading-tight">
                  {adv.title}
                </h3>
                <p className="text-[14px] text-[#666] leading-[1.7]">{adv.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESEARCH TRIPS ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-16">
          <div>
            <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
              Research Trips
            </span>
            <h2
              className="font-medium tracking-[-0.01em] text-[#1d1d1d] mb-6"
              style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
            >
              Exploring the world for inspiration
            </h2>
            <p className="text-[15px] text-[#666] leading-[1.7]">
              The firm organizes inspiring research trips worldwide to explore new
              materials, methods, and gain innovative insights.
            </p>
          </div>
          <div className="border-t border-[#e2e2e2]">
            {cultureTrips.map((trip, i) => (
              <div key={i} className="flex gap-6 py-5 border-b border-[#e2e2e2] items-start">
                <span className="text-[14px] font-semibold text-[#1d1d1d] w-12 flex-shrink-0 pt-0.5">
                  {trip.year}
                </span>
                <div className="flex-1">
                  <h4 className="text-[16px] font-medium text-[#1d1d1d] mb-1">
                    {trip.location}
                  </h4>
                  <p className="text-[14px] text-[#666] mb-0.5">{trip.cities}</p>
                  {trip.notes && (
                    <p className="text-[13px] text-[#999] italic">{trip.notes}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RECRUITMENT ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-[#1d1d1d]">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-white/40 mb-6">
            Join Us
          </span>
          <h2
            className="font-medium tracking-[-0.01em] text-white mb-6"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Build with us
          </h2>
          <p className="text-[17px] text-white/60 leading-[1.7] mb-4 max-w-[560px]">
            We&apos;re always looking for talented architects, designers, and technicians
            to join our team.
          </p>
          <p className="text-[14px] text-white/40 mb-10">
            Open position: Architect – Designer – Technician
          </p>
          <a
            href="mailto:contact@cargoarchitecture.ca"
            className="inline-flex items-center gap-3 border border-white/30 text-white px-8 py-3.5 text-[13px] uppercase tracking-[0.1em] no-underline hover:bg-white hover:text-[#1d1d1d] transition-colors"
          >
            Send a spontaneous application
          </a>
        </div>
      </section>
    </PageLayout>
  );
}
