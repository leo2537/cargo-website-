import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CARGOarchitecture | Architecture firm in Quebec City",
  description:
    "CARGOarchitecture brings together a team of talented professionals, including experienced architects, specialized building technicians, and interior designers.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased h-full`}>
      <body>{children}</body>
    </html>
  );
}
