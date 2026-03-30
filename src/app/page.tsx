"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import PageLayout from "@/components/PageLayout";

const slides = [
  {
    src: "https://cargoarchitecture.ca/wp-content/uploads/2024/09/CARGOarchitecture-Realisation-Multi-Elevation-1_1-1200x798.jpg",
    name: "Quartier Élévation",
    description: "6-storey multi-residential building, Lévis QC, 2022",
  },
  {
    src: "https://cargoarchitecture.ca/wp-content/uploads/2024/09/CARGOarchitecture-Realisation-Residentiel-Villa-Boreale-1-1200x800.jpg",
    name: "Villa Boréale",
    description: "Contemporary residential cabin, Charlevoix QC, 2015",
  },
  {
    src: "https://cargoarchitecture.ca/wp-content/uploads/2025/04/Cargoarchitecture-Multi-Residentielle-La-cour-app-01-2-1200x675.jpg",
    name: "La Cour",
    description: "Modern apartment complex, Québec City, 2025",
  },
  {
    src: "https://cargoarchitecture.ca/wp-content/uploads/2025/05/CARGOarchitecture-Quartier-Elevation-2_EXT-01_.jpg",
    name: "Quartier Élévation Phase 2",
    description: "Multi-residential complex phase 2, Lévis QC, 2024",
  },
];

const services = [
  {
    num: "01",
    category: "Residential",
    description: "Custom homes & villas",
    bgImage:
      "https://cargoarchitecture.ca/wp-content/uploads/2024/09/CARGOarchitecture-Realisation-Residentiel-Villa-Boreale-1-1200x800.jpg",
  },
  {
    num: "02",
    category: "Multi-Residential",
    description: "Apartment buildings & housing",
    bgImage:
      "https://cargoarchitecture.ca/wp-content/uploads/2025/04/Cargoarchitecture-Multi-Residentielle-La-cour-app-01-2-1200x675.jpg",
  },
  {
    num: "03",
    category: "Commercial",
    description: "Restaurants & retail",
    bgImage:
      "https://cargoarchitecture.ca/wp-content/uploads/2025/05/CargoArchitecture-Delice-de-lhetriere_01-1200x800.jpg",
  },
  {
    num: "04",
    category: "Institutional",
    description: "Public buildings & offices",
    bgImage:
      "https://cargoarchitecture.ca/wp-content/uploads/2025/08/CARGOarchitecture_Centre-a-Nous_EXT_1Px_DaveTremblay_01-1200x800.jpg",
  },
];

// Slide component with JS-driven hover popup
function Slide({ slide }: { slide: typeof slides[0] }) {
  const popupRef = useRef<HTMLDivElement>(null);

  const handleEnter = useCallback(() => {
    if (popupRef.current) popupRef.current.style.transform = "translateY(0)";
  }, []);
  const handleLeave = useCallback(() => {
    if (popupRef.current) popupRef.current.style.transform = "translateY(100%)";
  }, []);

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{ position: "relative", overflow: "hidden", flexShrink: 0, aspectRatio: "3/2" }}
      className="w-[50vw] max-md:w-[85vw]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={slide.src}
        alt={slide.name}
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "none" }}
      />
      <div
        ref={popupRef}
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: "white",
          padding: "16px",
          zIndex: 20,
          transform: "translateY(100%)",
          transition: "transform 300ms ease-out",
        }}
      >
        <p style={{ fontSize: "11px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#070707", marginBottom: "4px" }}>
          {slide.name}
        </p>
        <p style={{ fontSize: "12px", color: "#5d5d5d", lineHeight: 1.5 }}>
          {slide.description}
        </p>
      </div>
    </div>
  );
}

// Service column with JS-driven hover bg
function ServiceCol({ svc, isLast }: { svc: typeof services[0]; isLast: boolean }) {
  const bgRef = useRef<HTMLDivElement>(null);
  const handleEnter = useCallback(() => {
    if (bgRef.current) bgRef.current.style.opacity = "0.2";
  }, []);
  const handleLeave = useCallback(() => {
    if (bgRef.current) bgRef.current.style.opacity = "0";
  }, []);

  return (
    <Link
      href="/projects"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="no-underline block"
      style={{
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        borderRight: isLast ? "none" : "1px solid #dbdbdb",
      }}
    >
      {/* Hover background image */}
      <div
        ref={bgRef}
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${svc.bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0,
          transition: "opacity 300ms ease",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, minHeight: "300px", display: "flex", flexDirection: "column", padding: "40px 32px" }}>
        {/* Number — centered */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
          <span
            style={{
              fontSize: "clamp(80px, 10vw, 140px)",
              fontWeight: 300,
              lineHeight: 1,
              color: "#070707",
            }}
          >
            {svc.num}
          </span>
        </div>

        {/* Bottom content */}
        <div>
          <span
            style={{
              display: "inline-block",
              borderRadius: "9999px",
              border: "1px solid #070707",
              padding: "4px 12px",
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#070707",
              marginBottom: "12px",
            }}
          >
            {svc.category}
          </span>
          <p style={{ fontSize: "14px", color: "#5d5d5d", lineHeight: 1.6, marginBottom: "24px" }}>
            {svc.description}
          </p>
          <span style={{ fontSize: "20px", color: "#070707" }}>→</span>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[0] as HTMLElement;
    if (!slide) return;
    track.scrollTo({ left: active * slide.offsetWidth, behavior: "smooth" });
  }, [active]);

  return (
    <PageLayout>
      {/* ===== SLIDESHOW ===== */}
      <section style={{ paddingTop: "64px", overflow: "hidden" }}>
        <div ref={trackRef} style={{ display: "flex", overflowX: "hidden" }}>
          {slides.map((slide, i) => (
            <Slide key={i} slide={slide} />
          ))}
        </div>
      </section>

      {/* ===== BRAND ROW ===== */}
      <div style={{
        width: "100vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        padding: "1.5rem 0",
        margin: "0",
        overflow: "hidden",
        backgroundColor: "#fff",
      }}>
        <span style={{
          fontSize: "clamp(60px, 10vw, 140px)",
          fontWeight: 400,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          whiteSpace: "nowrap",
          paddingLeft: "1rem",
        }}>CARGO</span>
        <span style={{
          fontSize: "clamp(60px, 10vw, 140px)",
          fontWeight: 400,
          lineHeight: 1,
          letterSpacing: "-0.03em",
          whiteSpace: "nowrap",
          paddingRight: "1rem",
        }}>ARCHITECTURE</span>
      </div>

      {/* ===== SERVICES ===== */}
      <section style={{ borderTop: "1px solid #dbdbdb", borderBottom: "1px solid #dbdbdb", padding: "0 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
          {services.map((svc, i) => (
            <ServiceCol key={svc.num} svc={svc} isLast={i === services.length - 1} />
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
