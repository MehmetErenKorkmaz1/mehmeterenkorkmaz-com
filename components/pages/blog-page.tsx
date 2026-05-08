import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllBlogPosts } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";
import type { Locale } from "@/lib/i18n";
import { pathForLocale } from "@/lib/i18n";

export function BlogPage({ locale }: { locale: Locale }) {
  const posts = getAllBlogPosts(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: locale === "tr" ? `${siteConfig.name} Yazılar` : `${siteConfig.name} Writing`,
          url: `${siteConfig.url}${pathForLocale("/blog", locale)}`,
          inLanguage: locale
        }}
      />
      <Section
        eyebrow={locale === "tr" ? "Yazılar" : "Writing"}
        title={locale === "tr" ? "AI, yazılım ve ürün üzerine kısa teknik notlar." : "Short technical notes on AI, software, and product."}
        description={
          locale === "tr"
            ? "Teknolojiye Bakış."
            : "Overview of Technology"
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <Card key={post.slug}>
              <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString(locale === "tr" ? "tr-TR" : "en", { month: "long", day: "numeric", year: "numeric" })}
                </time>
                <span>{post.readingTime}</span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-ink dark:text-cloud">{post.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">{post.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                    {tag}
                  </span>
                ))}
              </div>
              <Link href={pathForLocale(`/blog/${post.slug}`, locale)} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-100">
                {locale === "tr" ? "Yazıyı oku" : "Read article"} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
