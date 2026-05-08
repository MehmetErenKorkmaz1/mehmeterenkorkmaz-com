import type { Metadata } from "next";
import { BlogPage } from "@/components/pages/blog-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Writing",
  path: "/en/blog",
  locale: "en",
  description: "Short technical notes by Mehmet Eren Korkmaz on AI, software engineering, full-stack development, and product."
});

export default function Page() {
  return <BlogPage locale="en" />;
}
