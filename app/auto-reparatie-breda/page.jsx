import SeoLandingTemplate from "../components/SeoLandingTemplate";
import { getSeoPageBySlug } from "../lib/seoPagesData";

const page = getSeoPageBySlug("auto-reparatie-breda");

export const metadata = {
  title: page.seoTitle,
  description: page.seoDescription,
  alternates: { canonical: `/${page.slug}` },
  openGraph: {
    title: page.seoTitle,
    description: page.seoDescription,
    url: `/${page.slug}`,
    images: [{ url: page.image, alt: page.imageAlt }],
  },
};

export default function AutoReparatieBredaPage() {
  return <SeoLandingTemplate page={page} />;
}
