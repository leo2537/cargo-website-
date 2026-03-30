import PageLayout from "@/components/PageLayout";
import { offices } from "@/lib/data";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact | CARGOarchitecture",
  description:
    "Start your architectural project with CARGOarchitecture. Contact our Quebec City office.",
};

export default function ContactPage() {
  return (
    <PageLayout>
      {/* ===== HERO ===== */}
      <section className="pt-40 pb-16 px-10 max-md:px-6 border-b border-[#e2e2e2] bg-white">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-6">
            Get in Touch
          </span>
          <h1
            className="font-medium tracking-[-0.02em] leading-[1.05] text-[#1d1d1d] mb-4"
            style={{ fontSize: "clamp(3rem, 6vw, 5rem)" }}
          >
            Contact
          </h1>
          <p className="text-[18px] text-[#666] leading-[1.7]">Your project starts here</p>
        </div>
      </section>

      {/* ===== CONTACT INFO ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-white border-b border-[#e2e2e2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-[17px] text-[#666] leading-[1.8] mb-8 max-w-prose">
              Collection of this information is the first step in an architectural project.
              We invite you to fill out the form or schedule an appointment with us.
            </p>
            <a
              href="mailto:contact@cargoarchitecture.ca"
              className="block text-[22px] font-medium text-[#1d1d1d] no-underline mb-8 hover:opacity-60 transition-opacity break-all"
            >
              contact@cargoarchitecture.ca
            </a>
            <a
              href="mailto:contact@cargoarchitecture.ca"
              className="inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.1em] text-[#1d1d1d] border-b border-[#1d1d1d] pb-1 no-underline hover:opacity-60 transition-opacity"
            >
              Schedule a Meeting
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            {offices.map(office => (
              <div key={office.name}>
                <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999] mb-3">
                  {office.name}
                </span>
                <p className="text-[15px] text-[#1d1d1d] leading-[1.7] mb-2">
                  {office.address}
                </p>
                <p className="text-[15px] text-[#666]">Tel: {office.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FORM ===== */}
      <section className="px-10 max-md:px-6 py-20 bg-[#f5f5f5]">
        <div className="max-w-[1440px] mx-auto">
          <span className="block text-[11px] font-medium tracking-[0.15em] uppercase text-[#999999] mb-4">
            Start a Project
          </span>
          <h2
            className="font-medium tracking-[-0.015em] text-[#1d1d1d] mb-4"
            style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
          >
            Tell us about your project
          </h2>
          <p className="text-[15px] text-[#666] mb-12">
            Collection of this information is the first step in an architectural project.
          </p>
          <ContactForm />
        </div>
      </section>
    </PageLayout>
  );
}
