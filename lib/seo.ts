import type { Metadata } from "next";
import { siteConfig } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string | null;
  keywords?: string[];
  locale?: Locale;
};

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = null,
  keywords = [],
  locale = "tr"
}: SeoInput = {}): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      languages: {
        tr: new URL(path.replace(/^\/en/, "") || "/", siteConfig.url).toString(),
        en: new URL(path.startsWith("/en") ? path : path === "/" ? "/en" : `/en${path}`, siteConfig.url).toString()
      }
    },
    keywords: [...siteConfig.keywords, ...keywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    openGraph: {
      type: "website",
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      images: image ? [{ url: image, width: 1200, height: 630, alt: fullTitle }] : undefined
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      images: image ? [image] : undefined
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1
      }
    }
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: ["Software Engineer", "Full-Stack Software & AI Engineer", "Head of Marketing"],
    description: siteConfig.description,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Bandırma Onyedi Eylül University"
    },
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Artificial Intelligence",
      "Computer Vision",
      "NLP",
      "TTS",
      "Voice AI",
      "React",
      "ASP.NET Core",
      "Flutter",
      "Product Engineering",
      "Product Growth",
      "Marketplace Systems"
    ],
    sameAs: [siteConfig.linkedin, siteConfig.github]
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: ["tr", "en"],
    publisher: personSchema()
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: personSchema(),
    areaServed: "Worldwide",
    serviceType: name
  };
}
