import Link from "next/link";
import JsonLd from "./JsonLd";
import { buildBreadcrumbJsonLd } from "../lib/businessInfo";

export default function Breadcrumbs({ items, dark = false }) {
  if (!Array.isArray(items) || items.length === 0) return null;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(items)} />
      <nav
        aria-label="Breadcrumb"
        className={`flex flex-wrap items-center gap-2 text-xs ${
          dark ? "text-neutral-400" : "text-neutral-500"
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <span key={item.href} className="inline-flex items-center gap-2">
              {idx > 0 && <span aria-hidden="true">/</span>}
              {isLast ? (
                <span
                  aria-current="page"
                  className={dark ? "text-neutral-200" : "text-neutral-900 font-medium"}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    dark
                      ? "transition-colors hover:text-white"
                      : "transition-colors hover:text-neutral-900"
                  }
                >
                  {item.name}
                </Link>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
