"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { BUSINESS } from "../lib/businessInfo";

export default function CopyAddressButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard?.writeText(BUSINESS.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525866] underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-[#111317]"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
          Adres gekopieerd
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Kopieer adres
        </>
      )}
    </button>
  );
}
