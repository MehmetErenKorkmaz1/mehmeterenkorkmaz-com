import type { Metadata } from "next";
import { BlogPage } from "@/components/pages/blog-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Yazılar",
  path: "/blog",
  locale: "tr",
  description: "Mehmet Eren Korkmaz tarafından AI, yazılım mühendisliği, full-stack geliştirme ve ürün üzerine kısa teknik notlar."
});

export default function Page() {
  return <BlogPage locale="tr" />;
}
