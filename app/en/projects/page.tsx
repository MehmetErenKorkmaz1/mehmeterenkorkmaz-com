import type { Metadata } from "next";
import { ProjectsPage } from "@/components/pages/projects-page";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  path: "/en/projects",
  locale: "en",
  description:
    "Projects by Mehmet Eren Korkmaz: Zanthex, SalonMerkezi, Dermacheck, Web Crawler, PHP/SQL systems, e-commerce, and security tools."
});

export default function Page() {
  return <ProjectsPage locale="en" />;
}
