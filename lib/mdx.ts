import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Locale } from "@/lib/i18n";

const blogRoot = path.join(process.cwd(), "content", "blog");

export type BlogPost = {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  readingTime: string;
  content: string;
  headings: { id: string; text: string }[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getHeadings(content: string) {
  return Array.from(content.matchAll(/^##\s+(.+)$/gm)).map((match) => ({
    id: slugify(match[1]),
    text: match[1]
  }));
}

function getBlogDirectory(locale: Locale) {
  return path.join(blogRoot, locale);
}

export function getBlogSlugs(locale: Locale = "tr") {
  const blogDirectory = getBlogDirectory(locale);
  if (!fs.existsSync(blogDirectory)) return [];
  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export function getBlogPost(slug: string, locale: Locale = "tr"): BlogPost {
  const blogDirectory = getBlogDirectory(locale);
  const fullPath = path.join(blogDirectory, `${slug}.mdx`);
  const file = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(file);

  return {
    locale,
    slug,
    title: data.title,
    description: data.description,
    date: data.date,
    tags: data.tags ?? [],
    readingTime: readingTime(content).text,
    content,
    headings: getHeadings(content)
  };
}

export function getAllBlogPosts(locale: Locale = "tr") {
  return getBlogSlugs(locale)
    .map((slug) => getBlogPost(slug, locale))
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}
