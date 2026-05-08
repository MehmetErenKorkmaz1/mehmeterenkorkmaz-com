import type { Metadata } from "next";
import { AboutPage } from "@/components/pages/about-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Hakkımda",
  path: "/about",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz hakkında: yazılım mühendisliği, AI sistemleri, ürün geliştirme, deneyim ve eğitim bilgileri."
});

export default function Page() {
  return <AboutPage locale="tr" />;
}
