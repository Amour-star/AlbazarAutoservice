import { SITE_URL } from "./lib/businessInfo";
import { SERVICE_CATEGORIES } from "./lib/servicesCatalog";
import { SEO_PAGES } from "./lib/seoPagesData";

export default function sitemap() {
  const now = new Date();

  const corePages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/autos", priority: 0.95, changeFrequency: "daily" },
    { path: "/diensten", priority: 0.9, changeFrequency: "monthly" },
    { path: "/afspraak", priority: 0.9, changeFrequency: "monthly" },
    { path: "/schade-offerte", priority: 0.9, changeFrequency: "monthly" },
    { path: "/auto-verkopen", priority: 0.9, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
  ];

  const serviceEntries = SERVICE_CATEGORIES.map((cat) => ({
    url: `${SITE_URL}/diensten/${cat.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const seoEntries = SEO_PAGES.map((page) => ({
    url: `${SITE_URL}/${page.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...corePages.map((p) => ({
      url: `${SITE_URL}${p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...serviceEntries,
    ...seoEntries,
  ];
}
