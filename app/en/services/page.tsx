import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/services-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Expertise",
  path: "/en/services",
  locale: "en",
  description:
    "Technical expertise of Mehmet Eren Korkmaz: full-stack web development, AI software development, Flutter mobile, marketplace, and product engineering."
});

export default function Page() {
  return <ServicesPage locale="en" />;
}
