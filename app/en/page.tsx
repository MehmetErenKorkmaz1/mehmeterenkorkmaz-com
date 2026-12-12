import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  path: "/en",
  locale: "en",
  description:
    "Mehmet Eren Korkmaz is the Founder of Adsenza Agency, a software engineer and AI engineer working across full-stack software, AI systems, digital marketing, and product growth."
});

export default function Page() {
  return <HomePage locale="en" />;
}
