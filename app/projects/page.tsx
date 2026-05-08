import type { Metadata } from "next";
import { ProjectsPage } from "@/components/pages/projects-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Projeler",
  path: "/projects",
  locale: "tr",
  description:
    "Mehmet Eren Korkmaz projeleri: Zanthex, SalonMerkezi, Dermacheck, Web Crawler, PHP/SQL web sistemleri, e-ticaret ve güvenlik araçları."
});

export default function Page() {
  return <ProjectsPage locale="tr" />;
}
