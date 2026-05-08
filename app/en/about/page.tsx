import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About",
  path: "/en/about",
  locale: "en",
  description:
    "About Mehmet Eren Korkmaz: software engineering, AI systems, product development, experience, and education."
});

export default function Page() {
  return <AboutPage locale="en" />;
}
