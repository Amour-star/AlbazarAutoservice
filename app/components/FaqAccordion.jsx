"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FaqAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState(0);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <div className="divide-y divide-neutral-200 border-y border-neutral-200">
      {faqs.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold text-[#111317] transition-colors hover:text-[#b91c1c]"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-neutral-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#b91c1c]" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm leading-relaxed text-[#525866]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
