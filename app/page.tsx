import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  path: "/",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz; Adsenza Agency kurucusu, yazılım mühendisi ve AI engineer. Full-stack yazılım, AI sistemleri, dijital pazarlama ve ürün büyümesi üzerine çalışır."
});

export default function Page() {
  return <HomePage locale="tr" />;
}
