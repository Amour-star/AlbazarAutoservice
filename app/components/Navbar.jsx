"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const labels = {
  nl: { home: "Home", services: "Diensten", autos: "Auto's", about: "Over ons", contact: "Contact" },
  en: { home: "Home", services: "Services", autos: "Cars", about: "About", contact: "Contact" },
  ar: { home: "الرئيسية", services: "خدماتنا", autos: "السيارات", about: "من نحن", contact: "اتصل بنا" },
};

const links = ["home", "services", "autos", "about", "contact"];

function LanguageSelect({ language, setLanguage, compact }) {
  return (
    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
      aria-label="Language"
      className="rounded bg-yellow-400 px-2 py-1.5 font-bold text-black"
    >
      <option value="en">{compact ? "🇬🇧" : "🇬🇧 English"}</option>
      <option value="nl">{compact ? "🇳🇱" : "🇳🇱 Nederlands"}</option>
      <option value="ar">{compact ? "🇸🇦" : "🇸🇦 العربية"}</option>
    </select>
  );
}

export default function Navbar({ activeId }) {
  const { language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = labels[language] || labels.nl;

  const goTo = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    // wait for the menu to collapse so the scroll target is stable
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }, 60);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed left-0 top-0 z-40 w-full border-b border-yellow-700/70 backdrop-blur-md transition-colors duration-300 ${
        scrolled || mobileOpen ? "bg-[#111]/95 shadow-lg shadow-black/40" : "bg-[#1a1a1a]/80"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6">
        <a href="#home" onClick={(e) => goTo(e, "home")} className="flex min-w-0 items-center gap-2 text-lg font-bold text-yellow-500 sm:text-xl">
          <img src="/logo.jpg" alt="Logo" className="h-9 w-9 shrink-0 rounded-full object-cover sm:h-10 sm:w-10" />
          <span className="truncate">Albazar Autoservice</span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center space-x-8 font-bold md:flex">
          {links.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => goTo(e, id)}
              className={`relative py-1 transition-colors ${
                activeId === id ? "text-yellow-300" : "text-yellow-400 hover:text-yellow-200"
              }`}
            >
              {t[id]}
              {activeId === id && (
                <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded bg-yellow-300" />
              )}
            </a>
          ))}
          <LanguageSelect language={language} setLanguage={setLanguage} />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageSelect language={language} setLanguage={setLanguage} compact />
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-lg text-yellow-400 active:bg-white/10"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? "x" : "m"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {mobileOpen ? <X size={26} /> : <Menu size={26} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col px-4 pb-4 pt-1 font-bold">
              {links.map((id, i) => (
                <motion.a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => goTo(e, id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className={`rounded-lg px-3 py-3.5 text-lg active:bg-white/10 ${
                    activeId === id ? "bg-yellow-400/10 text-yellow-300" : "text-yellow-100"
                  }`}
                >
                  {t[id]}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
