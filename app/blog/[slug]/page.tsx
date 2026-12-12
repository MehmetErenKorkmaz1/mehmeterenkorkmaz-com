import type { Metadata } from "next";
import { BlogPostPage } from "@/components/pages/blog-post-page";
import { getBlogPost, getBlogSlugs } from "@/lib/mdx";
import { createMetadata } from "@/lib/seo";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogSlugs("tr").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (!getBlogSlugs("tr").includes(slug)) return {};
  const post = getBlogPost(slug, "tr");

  return createMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    locale: "tr",
    type: "article",
    publishedTime: post.date,
    // TR and EN posts use different slugs, so there is no 1:1 translation to point hreflang at.
    languages: null
  });
}

export default async function Page({ params }: BlogPostPageProps) {
  const { slug } = await params;
  return <BlogPostPage locale="tr" slug={slug} />;
}
