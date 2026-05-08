import { getAllBlogPosts } from "@/lib/mdx";
import { siteConfig } from "@/lib/constants";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllBlogPosts("tr");
  const items = posts
    .map(
      (post) => `
        <item>
          <title><![CDATA[${post.title}]]></title>
          <link>${siteConfig.url}/blog/${post.slug}</link>
          <guid>${siteConfig.url}/blog/${post.slug}</guid>
          <pubDate>${new Date(post.date).toUTCString()}</pubDate>
          <description><![CDATA[${post.description}]]></description>
        </item>`
    )
    .join("");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8" ?>
      <rss version="2.0">
        <channel>
          <title>${siteConfig.name} Yazılar</title>
          <link>${siteConfig.url}/blog</link>
          <description>${siteConfig.description}</description>
          ${items}
        </channel>
      </rss>`,
    {
      headers: {
        "Content-Type": "application/rss+xml; charset=utf-8"
      }
    }
  );
}
