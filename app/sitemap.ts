import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";

const languagesFor = (path: string) => ({
  languages: {
    tr: `${siteConfig.url}${path}`,
    en: `${siteConfig.url}${path === "" ? "/en" : `/en${path}`}`
  }
});

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes = ["", "/about", "/services", "/projects", "/blog", "/contact"];
  const frequency = (path: string): "weekly" | "monthly" => (path === "" ? "weekly" : "monthly");
  const staticRoutes = [
    ...baseRoutes.map((path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: frequency(path),
      priority: path === "" ? 1 : 0.8,
      alternates: languagesFor(path)
    })),
    ...baseRoutes.map((path) => ({
      url: `${siteConfig.url}${path === "" ? "/en" : `/en${path}`}`,
      lastModified: new Date(),
      changeFrequency: frequency(path),
      priority: path === "" ? 0.9 : 0.7,
      alternates: languagesFor(path)
    }))
  ] satisfies MetadataRoute.Sitemap;

  const trBlogRoutes = getAllBlogPosts("tr").map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const enBlogRoutes = getAllBlogPosts("en").map((post) => ({
    url: `${siteConfig.url}/en/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  return [...staticRoutes, ...trBlogRoutes, ...enBlogRoutes];
}
