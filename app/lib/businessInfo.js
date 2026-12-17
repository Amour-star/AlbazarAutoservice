const DEFAULT_SITE_URL = "https://www.albazarauto.nl";

function normalizeSiteUrl(raw) {
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) return DEFAULT_SITE_URL;
  const withScheme = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL
);

export const BUSINESS = {
  name: "Albazar Autoservice",
  shortName: "Albazar Auto",
  legalName: "Garagebedrijf Albazar Autoservice",
  domain: "www.albazarauto.nl",
  url: SITE_URL,
  email: "info@albazarauto.nl",
  address: {
    street: "Hazeldonk 6297",
    postalCode: "4836LG",
    city: "Breda",
    region: "Noord-Brabant",
    country: "Nederland",
    countryCode: "NL",
    full: "Hazeldonk 6297, 4836LG Breda",
  },
  openingHoursDisplay: "Ma – Zo: 10:00 – 18:00",
  openingHoursSchema: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "10:00",
      closes: "18:00",
    },
  ],
  phones: [
    {
      display: "+31 6 42478920",
      tel: "+31642478920",
      whatsapp: "31642478920",
      primary: true,
    },
    {
      display: "+31 6 84430030",
      tel: "+31684430030",
      whatsapp: "31684430030",
      primary: false,
    },
    {
      display: "+31 6 45060805",
      tel: "+31645060805",
      whatsapp: "31645060805",
      primary: false,
    },
  ],
  primaryWhatsapp: "31642478920",
  primaryPhoneDisplay: "+31 6 42478920",
  primaryPhoneTel: "+31642478920",
  googleMapsUrl: "https://maps.app.goo.gl/3aPCaqepcUzYzvnC9",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Hazeldonk+6297,+4836LG+Breda&output=embed",
  social: {
    instagram:
      "https://www.instagram.com/albazar_auto_service?igsh=MTY5NzdoaWNtczNpbw%3D%3D&utm_source=qr",
    tiktok: "https://www.tiktok.com/@albazar.auto?_t=ZN-8vq4wGs2InW&_r=1",
  },
  rdwLogo: "/assets/aistudio/image_b51d0d7d.png",
  logo: "/logo.jpg",
  attribution: {
    prefix: "Website door",
    label: "alhafid.de",
    url: "https://alhafid.de/",
  },
};

export function buildWhatsAppUrl(
  message = "Hallo Albazar Autoservice, ik heb een vraag.",
  number = BUSINESS.primaryWhatsapp
) {
  const digits = String(number || BUSINESS.primaryWhatsapp).replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoRepair", "AutoDealer"],
    "@id": `${BUSINESS.url}/#business`,
    name: BUSINESS.name,
    alternateName: BUSINESS.legalName,
    url: BUSINESS.url,
    logo: `${BUSINESS.url}${BUSINESS.logo}`,
    image: `${BUSINESS.url}/images/editorial/hero-showroom.jpg`,
    email: BUSINESS.email,
    telephone: BUSINESS.primaryPhoneTel,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      postalCode: BUSINESS.address.postalCode,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      addressCountry: BUSINESS.address.countryCode,
    },
    areaServed: [
      { "@type": "City", name: "Breda" },
      { "@type": "AdministrativeArea", name: "Noord-Brabant" },
      { "@type": "Country", name: "Nederland" },
    ],
    openingHoursSpecification: BUSINESS.openingHoursSchema,
    contactPoint: BUSINESS.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.tel,
      contactType: "customer service",
      areaServed: "NL",
      availableLanguage: ["nl", "en", "ar"],
    })),
    sameAs: [
      BUSINESS.social.instagram,
      BUSINESS.social.tiktok,
      BUSINESS.googleMapsUrl,
    ],
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith("http")
        ? item.href
        : `${BUSINESS.url}${item.href}`,
    })),
  };
}

export function buildFaqJsonLd(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
