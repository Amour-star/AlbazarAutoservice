"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";
import { SERVICE_CATEGORIES } from "../lib/servicesCatalog";

const NAV_LINKS = [
  { href: "/autos", label: "Auto's" },
  { href: "/diensten", label: "Diensten" },
  { href: "/schade-offerte", label: "Schade offerte" },
  { href: "/auto-verkopen", label: "Auto verkopen" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0c0e]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-16 lg:px-8">
        {/* Zone 1: Brand wordmark (single clean line) */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <img
            src={BUSINESS.logo}
            alt="Albazar Autoservice"
            className="h-8 w-8 shrink-0 rounded object-cover ring-1 ring-white/15"
          />
          <span>{BUSINESS.shortName}</span>
        </Link>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap shrink-0 py-1 text-sm font-medium transition-colors ${
                  active
                    ? "text-white after:absolute after:inset-x-0 after:-bottom-[21px] after:h-0.5 after:bg-[#b91c1c]"
                    : "text-neutral-300 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/afspraak"
            className="hidden whitespace-nowrap shrink-0 rounded-md bg-[#b91c1c] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#991b1b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:inline-flex"
          >
            Afspraak maken
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Sluit navigatiemenu" : "Open navigatiemenu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-neutral-200 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0c0e] px-4 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobiele navigatie" className="space-y-1">
            <Link
              href="/"
              className={`block rounded-md px-3 py-3 text-base font-medium ${
                pathname === "/"
                  ? "bg-white/10 text-white"
                  : "text-neutral-200 hover:bg-white/5"
              }`}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-md px-3 py-3 text-base font-medium ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-neutral-200 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-white/10 pt-4">
            <p className="px-3 text-xs font-medium text-neutral-400">
              Dienstcategorieën
            </p>
            <div className="mt-2 grid gap-1">
              {SERVICE_CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/diensten/${cat.slug}`}
                  className="rounded-md px-3 py-2 text-sm text-neutral-300 hover:bg-white/5 hover:text-white"
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            <Link
              href="/afspraak"
              className="flex min-h-[44px] items-center justify-center rounded-md bg-[#b91c1c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#991b1b]"
            >
              Afspraak maken
            </Link>
            <a
              href={buildWhatsAppUrl(
                "Hallo Albazar Autoservice, ik heb een vraag."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center rounded-md border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-neutral-400 tabular-nums">
            {BUSINESS.phones.map((phone) => (
              <a
                key={phone.tel}
                href={`tel:${phone.tel}`}
                className="inline-flex items-center gap-1 py-1 text-neutral-300 hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                {phone.display}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
