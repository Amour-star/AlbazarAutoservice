import SeoLandingTemplate from "../components/SeoLandingTemplate";
import { getSeoPageBySlug } from "../lib/seoPagesData";

const page = getSeoPageBySlug("autobedrijf-breda");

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

export default function AutobedrijfBredaPage() {
  return <SeoLandingTemplate page={page} />;
}
