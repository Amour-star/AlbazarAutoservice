import "./globals.css";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { LanguageProvider } from "./context/LanguageContext";
import SiteShell from "./components/SiteShell";
import JsonLd from "./components/JsonLd";
import {
  BUSINESS,
  SITE_URL,
  buildLocalBusinessJsonLd,
} from "./lib/businessInfo";

const displayFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Albazar Autoservice Breda | Occasions, Onderhoud & Schade",
    template: "%s",
  },
  description:
    "Uw betrouwbare RDW-erkende autobedrijf in Breda aan Hazeldonk 6297. Auto in- en verkoop, onderhoud, schadeherstel, detailing, import, export en transport.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: "Albazar Autoservice Breda | Uw betrouwbare autobedrijf",
    description:
      "Occasions, vakkundig onderhoud, schadeherstel, car detailing en RDW-erkende import, export & autotransport aan Hazeldonk 6297 in Breda.",
    images: [
      {
        url: "/images/editorial/hero-showroom.jpg",
        width: 1200,
        height: 675,
        alt: "Albazar Autoservice Breda showroom en werkplaats",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Albazar Autoservice Breda | Occasions, Onderhoud & Schade",
    description:
      "RDW-erkend autobedrijf in Breda voor verkoop, onderhoud, schadeherstel, detailing en import/export.",
    images: ["/images/editorial/hero-showroom.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0c0e",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="nl"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#111317] antialiased selection:bg-[#b91c1c] selection:text-white"
      >
        <JsonLd data={buildLocalBusinessJsonLd()} />
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
