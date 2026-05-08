import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Software Engineer and AI Engineer",
  path: "/en",
  locale: "en",
  description:
    "Mehmet Eren Korkmaz is a software engineer working across full-stack software, AI systems, Flutter mobile apps, marketplace products, and product growth."
});

export default function Page() {
  return <HomePage locale="en" />;
}
