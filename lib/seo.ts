import type { Metadata } from "next";
import { adsenza, siteConfig } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string | null;
  keywords?: string[];
  locale?: Locale;
  type?: "website" | "article" | "profile";
  publishedTime?: string;
  /**
   * Explicit hreflang map. Pass `null` for pages without a translated
   * counterpart (e.g. blog posts whose slugs differ per language), so we never
   * point search engines at a URL that 404s.
   */
  languages?: Partial<Record<Locale | "x-default", string>> | null;
};

const PERSON_ID = `${siteConfig.url}/#person`;
const WEBSITE_ID = `${siteConfig.url}/#website`;
const ADSENZA_ID = `${adsenza.url}/#organization`;

const absolute = (path: string) => new URL(path, siteConfig.url).toString();

function defaultLanguages(path: string) {
  const trPath = path.replace(/^\/en(?=\/|$)/, "") || "/";
  const enPath = trPath === "/" ? "/en" : `/en${trPath}`;
  return { tr: absolute(trPath), en: absolute(enPath), "x-default": absolute(trPath) };
}

export function createMetadata({
  title,
  description = siteConfig.description,
  path = "/",
  image = "/opengraph-image",
  keywords = [],
  locale = "tr",
  type = "website",
  publishedTime,
  languages
}: SeoInput = {}): Metadata {
  const url = absolute(path);
  const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
  const images = image ? [{ url: image, width: 1200, height: 630, alt: fullTitle }] : undefined;

  return {
    title: { absolute: fullTitle },
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
      ...(languages === null ? {} : { languages: languages ?? defaultLanguages(path) })
    },
    keywords: [...siteConfig.keywords, ...keywords],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: locale === "tr" ? "tr_TR" : "en_US",
      alternateLocale: locale === "tr" ? ["en_US"] : ["tr_TR"],
      ...(type === "article" && publishedTime
        ? { publishedTime, authors: [siteConfig.url] }
        : {}),
      ...(images ? { images } : {})
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {})
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ADSENZA_ID,
    name: adsenza.name,
    url: adsenza.url,
    description: adsenza.description,
    founder: { "@id": PERSON_ID }
  };
}

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    image: absolute("/images/profile.jpeg"),
    jobTitle: ["Founder of Adsenza Agency", "Software Engineer", "Full-Stack Software & AI Engineer"],
    description: siteConfig.description,
    worksFor: { "@id": ADSENZA_ID },
    founder: { "@id": ADSENZA_ID },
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
      "Digital Marketing",
      "Performance Marketing",
      "Marketplace Systems"
    ],
    sameAs: [siteConfig.linkedin, siteConfig.github, adsenza.url]
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: ["tr", "en"],
    publisher: { "@id": PERSON_ID }
  };
}

/** Site-wide graph: Person, WebSite and the Adsenza Agency organization. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [personSchema(), organizationSchema(), websiteSchema()]
  };
}

export function serviceSchema(name: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    provider: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    serviceType: name
  };
}

export function blogPostingSchema(input: {
  title: string;
  description: string;
  date: string;
  url: string;
  locale: Locale;
  tags: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    inLanguage: input.locale,
    keywords: input.tags.join(", "),
    url: input.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
    image: absolute("/opengraph-image"),
    author: { "@type": "Person", "@id": PERSON_ID, name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Person", "@id": PERSON_ID, name: siteConfig.name, url: siteConfig.url }
  };
}
