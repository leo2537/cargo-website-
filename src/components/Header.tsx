"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon } from "@/components/icons";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#C8E636]">
        <div className="max-w-[1440px] mx-auto px-10 max-md:px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            className="no-underline flex-shrink-0"
            style={{ fontSize: "1.1rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#070707" }}
          >
            CARGO
          </Link>

          {/* Desktop nav — centered */}
          <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-[13px] tracking-[0.03em] no-underline text-[#070707] transition-opacity duration-[150ms] relative pb-0.5",
                  "after:absolute after:bottom-0 after:left-0 after:h-px after:bg-[#070707]",
                  "after:transition-all after:duration-[150ms]",
                  pathname === link.href
                    ? "after:w-full"
                    : "after:w-0 hover:after:w-full hover:opacity-60"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="/fr/"
              className="hidden md:block text-[12px] uppercase tracking-[0.06em] text-[#070707] no-underline opacity-60 hover:opacity-100 transition-opacity duration-[150ms]"
            >
              Fr
            </Link>
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center bg-[#070707] text-white text-[11px] uppercase tracking-[0.1em] px-5 py-2.5 no-underline hover:opacity-80 transition-opacity duration-[150ms]"
            >
              Your project starts here
            </Link>
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-1 text-[#070707] cursor-pointer bg-transparent border-none"
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[100] bg-[#C8E636] flex flex-col">
          <div className="flex items-center justify-between px-6 h-16">
            <span style={{ fontSize: "1.1rem", fontWeight: 800, letterSpacing: "-0.02em", color: "#070707" }}>
              CARGO
            </span>
            <button
              onClick={() => setMobileOpen(false)}
              className="p-1 text-[#070707] cursor-pointer bg-transparent border-none"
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
                  "text-[24px] font-medium py-5 border-b border-black/10 no-underline transition-opacity duration-[150ms] text-[#070707]",
                  pathname === link.href ? "opacity-100" : "opacity-60 hover:opacity-100"
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="px-6 pb-10 flex flex-col gap-4">
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center bg-[#070707] text-white text-[12px] uppercase tracking-[0.1em] px-5 py-3.5 no-underline"
            >
              Your project starts here
            </Link>
            <Link href="/fr/" className="text-[13px] uppercase tracking-[0.05em] text-[#070707] no-underline opacity-60">
              Fr
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
