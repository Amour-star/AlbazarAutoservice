"use client";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import HomeSection from "./sections/HomeSection";
import ServicesSection from "./sections/ServicesSection";
import dynamic from "next/dynamic";

const AutosSection = dynamic(() => import("./sections/AutosSection"), {
  ssr: false,
});
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";

const sectionIds = ["home", "services", "autos", "about", "contact"];

export default function HomePage() {
  const activeId = useScrollSpy(sectionIds, 100);

  return (
    <div className="scroll-smooth">
      <Navbar activeId={activeId} />
      <div className="relative z-10 mb-0">
        <HomeSection />
      </div>

      {/* RDW Erkend Logo Full-Width Section with No Extra Space */}
      <div className="relative z-10 w-full bg-[#0f0f0f] py-0 m-0 flex items-center justify-center">
        <img
          src="/images/Logo-RDW480.png.webp"
          alt="RDW Erkend"
          className="w-full max-w-5xl h-auto object-contain"
        />
      </div>

      <div className="relative z-10 mt-0">
        <ServicesSection />
      </div>
      <div className="relative z-10">
        <AutosSection />
      </div>
      <div className="relative z-10">
        <AboutSection />
      </div>
      <div className="relative z-10">
        <ContactSection />
      </div>
      <BackToTopButton />
    </div>
  );
}

function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 bg-emerald-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-emerald-700 z-50"
    >
      ↑ Top
    </button>
  );
}
