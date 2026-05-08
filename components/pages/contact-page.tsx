import Link from "next/link";
import { ArrowUpRight, Mail, Network } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import type { Locale } from "@/lib/i18n";

export function ContactPage({ locale }: { locale: Locale }) {
  const content =
    locale === "tr"
      ? {
          eyebrow: "İletişim",
          title:
            "AI, software engineering, ürün geliştirme ve dijital büyüme üzerine bağlantı kuralım.",
          description:
            "Yazılım mimarisi, AI sistemleri, web & mobil ürünler, marketplace yapıları, backend servisleri, growth stratejileri ve dijital ürün geliştirme üzerine iletişime geçebilirsiniz.",
          availabilityTitle: "Profesyonel İletişim",
          availabilityText:
            "Teknik üretimi; ürün, veri, kullanıcı deneyimi, pazarlama ve büyüme perspektifiyle birlikte ele alan projeler üzerine konuşmaya açığım.",
          mailTitle: "E-Posta",
          linkedinTitle: "LinkedIn",
          directContact: "Doğrudan iletişim",
          directContactText:
            "En hızlı iletişim yöntemi e-posta üzerinden ulaşmaktır.",
          sendMail: "E-Posta Gönder",
          viewLinkedin: "LinkedIn Profilini Aç",
          mailDescription:
            "Proje, iş birliği veya teknik konular için doğrudan e-posta üzerinden iletişime geçebilirsiniz.",
          linkedinDescription:
            "Profesyonel geçmişim, deneyimlerim ve kariyer yolculuğum için LinkedIn profilimi inceleyebilirsiniz.",
        }
      : {
          eyebrow: "Contact",
          title:
            "Let’s connect around AI, software engineering, product development, and digital growth.",
          description:
            "Feel free to reach out regarding software architecture, AI systems, web & mobile products, marketplace platforms, backend services, growth strategies, and digital product development.",
          availabilityTitle: "Professional Contact",
          availabilityText:
            "I’m open to discussions around projects that combine technical execution with product, data, user experience, marketing, and growth perspectives.",
          mailTitle: "Email",
          linkedinTitle: "LinkedIn",
          directContact: "Direct communication",
          directContactText:
            "The fastest way to get in touch is through email.",
          sendMail: "Send Email",
          viewLinkedin: "Open LinkedIn Profile",
          mailDescription:
            "You can directly reach out via email regarding projects, collaborations, or technical discussions.",
          linkedinDescription:
            "You can explore my professional background, experience, and career journey on LinkedIn.",
        };

  const contacts = [
    {
      title: content.mailTitle,
      description: content.mailDescription,
      href: "mailto:erenkrkmaz.01@gmail.com",
      icon: Mail,
      action: content.sendMail,
    },
    {
      title: content.linkedinTitle,
      description: content.linkedinDescription,
      href: "https://www.linkedin.com/in/mehmet-eren-korkmaz-b53b75222",
      icon: Network,
      action: content.viewLinkedin,
    },
  ];

  return (
    <Section
      eyebrow={content.eyebrow}
      title={content.title}
      description={content.description}
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-100">
              {content.availabilityTitle}
            </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-ink dark:text-cloud sm:text-4xl">
              {content.directContact}
            </h2>

            <p className="mt-5 text-base leading-8 text-muted">
              {content.availabilityText}
            </p>

            <p className="mt-5 text-sm leading-7 text-muted">
              {content.directContactText}
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="mailto:erenkrkmaz.01@gmail.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-5 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-cloud dark:text-ink dark:hover:bg-brand-100"
            >
              <Mail className="h-4 w-4" />
              {content.sendMail}
            </a>

            <Link
              href="https://www.linkedin.com/in/mehmet-eren-korkmaz-b53b75222"
              target="_blank"
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-5 text-sm font-semibold text-ink transition hover:border-brand-500 hover:text-brand-600 dark:text-cloud dark:hover:text-brand-100"
            >
              <Network className="h-4 w-4" />
              LinkedIn
            </Link>
          </div>
        </Card>

        <div className="grid gap-4">
          {contacts.map((item) => (
            <Card
              key={item.title}
              className="group overflow-hidden p-0 transition hover:-translate-y-1 hover:shadow-md"
            >
              <a
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                className="flex items-center justify-between gap-5 p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-line bg-muted/20">
                    <item.icon className="h-5 w-5 text-brand-600 dark:text-brand-100" />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-ink dark:text-cloud">
                      {item.title}
                    </p>

                    <p className="mt-2 max-w-xl text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="hidden items-center gap-1 text-sm font-semibold text-brand-600 transition group-hover:translate-x-0.5 dark:text-brand-100 sm:inline-flex">
                  {item.action}
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </a>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}