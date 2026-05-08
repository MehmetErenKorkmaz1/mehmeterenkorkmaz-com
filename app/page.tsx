import type { Metadata } from "next";
import { HomePage } from "@/components/pages/home-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Yazılım Mühendisi ve AI Engineer",
  path: "/",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz; full-stack yazılım, AI sistemleri, Flutter mobil uygulamalar, marketplace ürünleri ve ürün büyümesi üzerine çalışan yazılım mühendisidir."
});

export default function Page() {
  return <HomePage locale="tr" />;
}
