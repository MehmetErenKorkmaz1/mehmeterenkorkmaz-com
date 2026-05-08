import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { JsonLd } from "@/components/seo/json-ld";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { siteConfig } from "@/lib/constants";
import { getBlogPost, getBlogSlugs } from "@/lib/mdx";
import type { Locale } from "@/lib/i18n";
import { pathForLocale } from "@/lib/i18n";

export function BlogPostPage({ locale, slug }: { locale: Locale; slug: string }) {
  if (!getBlogSlugs(locale).includes(slug)) notFound();
  const post = getBlogPost(slug, locale);

  return (
    <>
      <ReadingProgress />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: locale,
          author: { "@type": "Person", name: siteConfig.name, url: siteConfig.url },
          publisher: { "@type": "Person", name: siteConfig.name },
          mainEntityOfPage: `${siteConfig.url}${pathForLocale(`/blog/${post.slug}`, locale)}`
        }}
      />
      <article className="container-page py-12 sm:py-16">
        <header className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString(locale === "tr" ? "tr-TR" : "en", { month: "long", day: "numeric", year: "numeric" })}
            </time>
            <span>{post.readingTime}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold tracking-normal text-ink dark:text-cloud sm:text-5xl">
            {post.title}
          </h1>
          <p className="body-lg mt-5">{post.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="mx-auto mt-10 grid max-w-6xl gap-10 lg:grid-cols-[1fr_220px]">
          <div className="prose prose-neutral max-w-none dark:prose-invert prose-headings:scroll-mt-24 prose-headings:tracking-normal prose-p:text-muted prose-a:text-brand-600 dark:prose-a:text-brand-100">
            <MDXRemote
              source={post.content}
              options={{
                mdxOptions: {
                  rehypePlugins: [
                    rehypeSlug,
                    [rehypeAutolinkHeadings, { behavior: "wrap" }],
                    [rehypePrettyCode, { theme: "github-dark" }]
                  ]
                }
              }}
            />
          </div>
          {post.headings.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-lg border border-line bg-surface/90 p-4 backdrop-blur">
                <p className="text-sm font-semibold text-ink dark:text-cloud">{locale === "tr" ? "İçindekiler" : "Contents"}</p>
                <nav className="mt-3 grid gap-2">
                  {post.headings.map((heading) => (
                    <a key={heading.id} href={`#${heading.id}`} className="text-sm leading-6 text-muted transition hover:text-ink dark:hover:text-cloud">
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}
        </div>
      </article>
    </>
  );
}
