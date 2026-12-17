"use client";

import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsAppUrl } from "../lib/businessInfo";

function getPrefilledMessage(pathname) {
  if (pathname.startsWith("/autos")) {
    return "Hallo Albazar Autoservice, ik heb een vraag over een auto uit jullie voorraad.";
  }
  if (pathname.startsWith("/schade")) {
    return "Hallo Albazar Autoservice, ik wil graag een schade offerte bespreken.";
  }
  if (pathname.startsWith("/auto-verkopen")) {
    return "Hallo Albazar Autoservice, ik wil graag mijn auto aanbieden voor verkoop.";
  }
  if (pathname.startsWith("/afspraak")) {
    return "Hallo Albazar Autoservice, ik wil graag een afspraak inplannen in Breda.";
  }
  if (pathname.includes("import") || pathname.includes("export") || pathname.includes("transport")) {
    return "Hallo Albazar Autoservice, ik heb een vraag over import, exportdocumenten of autotransport.";
  }
  return "Hallo Albazar Autoservice, ik heb een vraag via albazarauto.nl.";
}

export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const href = buildWhatsAppUrl(getPrefilledMessage(pathname));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Stuur een WhatsApp bericht naar Albazar Autoservice"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-lg border border-white/15 bg-[#14161a] px-4 py-3 text-sm font-semibold text-white shadow-xl transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#1d2026] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b91c1c] md:inline-flex"
    >
      <FaWhatsapp className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
      <span className="whitespace-nowrap">WhatsApp</span>
    </a>
  );
}
