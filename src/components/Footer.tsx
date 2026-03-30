import Link from "next/link";
import { CargoLogoWhite } from "@/components/icons";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-[#1d1d1d] text-white">
      <div className="max-w-[1440px] mx-auto px-10 max-md:px-6 pt-16 pb-10">
        {/* 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Col 1: Logo */}
          <div className="flex flex-col gap-6">
            <CargoLogoWhite className="h-7 w-auto self-start" />
            <p className="text-[13px] text-white/50 leading-[1.7] max-w-[220px]">
              Architecture firm in Quebec City. Building projects that connect ideas, people, and communities.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <span className="block text-[10px] font-medium tracking-[0.15em] uppercase text-white/30 mb-5">
              Navigation
            </span>
            <nav className="flex flex-col gap-3">
              {navLinks.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[14px] text-white/60 no-underline hover:text-white transition-colors duration-[150ms] [transition-timing-function:cubic-bezier(.4,0,.2,1)]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3: Contact */}
          <div>
            <span className="block text-[10px] font-medium tracking-[0.15em] uppercase text-white/30 mb-5">
              Contact
            </span>
            <div className="flex flex-col gap-4">
              <div>
                <span className="block text-[10px] tracking-[0.1em] uppercase text-white/30 mb-1">Quebec City</span>
                <a
                  href="tel:+14186501886"
                  className="text-[14px] text-white/60 no-underline hover:text-white transition-colors duration-[150ms]"
                >
                  418.650.1886
                </a>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.1em] uppercase text-white/30 mb-1">Montreal</span>
                <a
                  href="tel:+15145482494"
                  className="text-[14px] text-white/60 no-underline hover:text-white transition-colors duration-[150ms]"
                >
                  514.548.2494
                </a>
              </div>
              <div>
                <span className="block text-[10px] tracking-[0.1em] uppercase text-white/30 mb-1">USA</span>
                <a
                  href="tel:+18006748478"
                  className="text-[14px] text-white/60 no-underline hover:text-white transition-colors duration-[150ms]"
                >
                  1.800.674.8478
                </a>
              </div>
              <a
                href="mailto:contact@cargoarchitecture.ca"
                className="text-[13px] text-white/40 no-underline hover:text-white transition-colors duration-[150ms] mt-2"
              >
                contact@cargoarchitecture.ca
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-[11px] text-white/30">
            ©CARGOarchitecture inc. 2026, all rights reserved
          </p>
          <div className="flex flex-wrap gap-6 text-[11px] text-white/30">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors duration-[150ms] no-underline"
            >
              Privacy policy
            </Link>
            <span>
              Digital experience by{" "}
              <a
                href="https://instynctweb.com/"
                className="hover:text-white transition-colors duration-[150ms] no-underline"
              >
                Instynct
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
