"use client";
import { useScrollSpy } from "./hooks/useScrollSpy";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import HomeSection from "./sections/HomeSection";
import ServicesSection from "./sections/ServicesSection";
import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";

const AutosSection = dynamic(() => import("./sections/AutosSection"), {
  ssr: false,
});

const sectionIds = ["home", "services", "autos", "about", "contact"];

export default function HomePage() {
  const activeId = useScrollSpy(sectionIds, 100);

  return (
    <div>
      <Navbar activeId={activeId} />
      <div className="relative z-10 pt-16">
        <HomeSection />
      </div>

      {/* RDW Erkend logo */}
      <div className="relative z-10 flex w-full items-center justify-center bg-[#0f0f0f]">
        <motion.img
          src="/images/Logo-RDW480.png.webp"
          alt="RDW Erkend"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="h-auto w-full max-w-md object-contain px-4 sm:max-w-3xl"
        />
      </div>

      <div className="relative z-10">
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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Terug naar boven"
          className="fixed bottom-5 right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-xl text-white shadow-lg hover:bg-emerald-700"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}
