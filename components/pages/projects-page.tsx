import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";
import type { Locale } from "@/lib/i18n";

export function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <Section
      eyebrow={locale === "tr" ? "Projeler" : "Projects"}
      title={locale === "tr" ? "Gerçekleştirilen Projeler" : "Completed Projects"}
      description={
        locale === "tr"
          ? "AI, marketplace, computer vision, PHP/SQL web sistemleri, e-ticaret ve güvenlik araçları üzerine geliştirilmiş seçili çalışmalar."
          : "Selected work across AI, marketplaces, computer vision, PHP/SQL web systems, e-commerce, and security tooling."
      }
    >
      <div className="space-y-4">
        {projects.map((project) => (
          <Card key={project.title}>
            <div className="grid gap-5 lg:grid-cols-[0.35fr_1fr]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-100">
                  {project.category[locale]}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-ink dark:text-cloud">{project.title}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-line px-2.5 py-1 text-xs text-muted">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm leading-7 text-muted">{project.details[locale]}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-md border border-line px-2.5 py-1 text-xs text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
