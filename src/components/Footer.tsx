import Link from "next/link";
import { CargoLogoWhite, ArchitectureWordmarkWhite } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="bg-[#1d1d1d] text-white">
      <div className="max-w-[1440px] mx-auto px-10 max-md:px-6 pt-16 pb-10">
        {/* Logos */}
        <div className="flex items-end gap-4 mb-16 flex-wrap">
          <CargoLogoWhite className="h-8 w-auto" />
          <ArchitectureWordmarkWhite className="h-[18px] w-auto opacity-60" />
        </div>
        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex justify-between items-center flex-wrap gap-4">
          <p className="text-[12px] text-white/40">
            ©CARGOarchitecture inc. 2026, all rights reserved
          </p>
          <div className="flex flex-wrap gap-6 text-[12px] text-white/40">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors no-underline"
            >
              Privacy policy
            </Link>
            <span>
              Digital Experience Created by{" "}
              <a
                href="https://instynctweb.com/"
                className="hover:text-white transition-colors no-underline"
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
