"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CargoLogoDark, MenuIcon, CloseIcon } from "@/components/icons";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300",
          scrolled
            ? "border-b border-[#e2e2e2] shadow-[0_1px_8px_rgba(0,0,0,0.06)]"
            : "border-b border-transparent"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-10 max-md:px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <CargoLogoDark className="h-7 w-auto" />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[14px] tracking-[0.02em] no-underline transition-colors relative pb-0.5",
                  "after:absolute after:bottom-0 after:left-0 after:h-px after:bg-current after:transition-all after:duration-300",
                  pathname === link.href
                    ? "text-[#1d1d1d] after:w-full"
                    : "text-[#1d1d1d] after:w-0 hover:after:w-full"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              href="/fr/"
              className="text-[13px] uppercase tracking-[0.05em] text-[#999999] no-underline hover:text-[#1d1d1d] transition-colors"
            >
              Fr
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-1 text-[#1d1d1d] cursor-pointer bg-transparent border-none"
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-white flex flex-col">
          <div className="flex items-center justify-between px-6 h-20 border-b border-[#e2e2e2]">
            <CargoLogoDark className="h-7 w-auto" />
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1 text-[#1d1d1d] cursor-pointer bg-transparent border-none"
              aria-label="Close menu"
            >
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex-1 flex flex-col px-6 pt-8">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "text-[24px] font-medium py-5 border-b border-[#e2e2e2] no-underline transition-colors",
                  pathname === link.href
                    ? "text-[#1d1d1d]"
                    : "text-[#666666] hover:text-[#1d1d1d]"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-6 pb-10">
            <Link
              href="/fr/"
              className="text-[13px] uppercase tracking-[0.05em] text-[#999] no-underline"
            >
              Fr
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
