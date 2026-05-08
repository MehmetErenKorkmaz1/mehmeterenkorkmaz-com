import type { Metadata } from "next";
import { ServicesPage } from "@/components/pages/services-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Uzmanlık",
  path: "/services",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz teknik uzmanlık alanları: full-stack web geliştirme, AI software development, Flutter mobile, marketplace ve product engineering."
});

export default function Page() {
  return <ServicesPage locale="tr" />;
}
