import type { Metadata } from "next";
import { ContactPage } from "@/components/pages/contact-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "İletişim",
  path: "/contact",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz ile AI projeleri, full-stack geliştirme, mobil uygulama, marketplace ve ürün geliştirme iş birlikleri için iletişime geçin."
});

export default function Page() {
  return <ContactPage locale="tr" />;
}
