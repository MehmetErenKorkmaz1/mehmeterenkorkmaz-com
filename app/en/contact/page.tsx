import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  path: "/en/contact",
  locale: "en",
  description:
    "Contact Mehmet Eren Korkmaz for AI projects, full-stack software engineering, mobile apps, marketplace platforms, and product collaborations."
});

export default function Page() {
  return <ContactPage locale="en" />;
}
