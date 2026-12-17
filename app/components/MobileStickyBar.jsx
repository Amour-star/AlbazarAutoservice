"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { BUSINESS, buildWhatsAppUrl } from "../lib/businessInfo";

export default function MobileStickyBar() {
  const pathname = usePathname() || "/";

  const waMessage = pathname.startsWith("/schade")
    ? "Hallo Albazar Autoservice, ik wil graag een schade offerte bespreken."
    : pathname.startsWith("/auto-verkopen")
    ? "Hallo Albazar Autoservice, ik wil graag mijn auto verkopen."
    : pathname.startsWith("/autos")
    ? "Hallo Albazar Autoservice, ik heb interesse in een auto uit jullie voorraad."
    : "Hallo Albazar Autoservice, ik heb een vraag.";

  return (
    <div
      role="region"
      aria-label="Snelle mobiele contactopties"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0b0c0e]/95 pb-[env(safe-area-inset-bottom)] text-white backdrop-blur-md md:hidden"
    >
      <div className="grid h-[52px] grid-cols-3 divide-x divide-white/10">
        <a
          href={`tel:${BUSINESS.primaryPhoneTel}`}
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white active:bg-white/10"
        >
          <Phone className="h-4 w-4 text-neutral-300" aria-hidden="true" />
          <span>Bellen</span>
        </a>
        <a
          href={buildWhatsAppUrl(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-xs font-semibold text-white active:bg-white/10"
        >
          <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/afspraak"
          className="flex items-center justify-center gap-1.5 bg-[#b91c1c] text-xs font-semibold text-white active:bg-[#991b1b]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Afspraak</span>
        </Link>
      </div>
    </div>
  );
}
