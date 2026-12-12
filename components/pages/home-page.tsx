import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { profile, techGroups } from "@/content/profile";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { getAllBlogPosts } from "@/lib/mdx";
import type { Locale } from "@/lib/i18n";
import { pathForLocale } from "@/lib/i18n";
import { adsenza } from "@/lib/constants";

export function HomePage({ locale }: { locale: Locale }) {
  const t = profile[locale];
  const posts = getAllBlogPosts(locale).slice(0, 2);

  const heroText =
    locale === "tr"
      ? "Yazılım mühendisliği, yapay zekâ, ürün geliştirme, dijital pazarlama ve iş büyümesini aynı strateji altında birleştiren mühendislik ve yönetim profili."
      : "An engineering and leadership profile combining software engineering, artificial intelligence, product development, digital marketing, and business growth under one strategy.";

  const domains =
    locale === "tr"
      ? [
          {
            title: "Mühendislik",
            text: "Full-stack geliştirme, ölçeklenebilir mimari, backend sistemleri ve üretim odaklı teknik çözümler.",
          },
          {
            title: "AI & Otomasyon",
            text: "Computer vision, NLP, veri işleme ve AI destekli operasyonel otomasyon sistemleri.",
          },
          {
            title: "Growth & Marketing",
            text: "Ürün stratejisi, dijital marketing, marka konumlandırması, kullanıcı edinimi ve iş geliştirme.",
          },
        ]
      : [
          {
            title: "Engineering",
            text: "Full-stack development, scalable architecture, backend systems, and production-focused technical solutions.",
          },
          {
            title: "AI & Automation",
            text: "Computer vision, NLP, data processing, and AI-powered operational automation systems.",
          },
          {
            title: "Growth & Marketing",
            text: "Product strategy, digital marketing, brand positioning, user acquisition, and business development.",
          },
        ];

  const capabilityCards =
    locale === "tr"
      ? [
          {
            title: "Ürün Stratejisi",
            text: "Fikir, kullanıcı ihtiyacı, pazar konumu, gelir modeli ve büyüme potansiyelini birlikte değerlendiririm.",
          },
          {
            title: "Dijital Büyüme",
            text: "Pazarlama, satış hunisi, kullanıcı kazanımı, marka dili ve performans odaklı dijital kanallar üzerine çalışırım.",
          },
          {
            title: "Teknik Uygulama",
            text: "Frontend, backend, mobil, AI, veri ve otomasyon sistemlerini üretim ortamına taşınabilir yapıda geliştiririm.",
          },
        ]
      : [
          {
            title: "Product Strategy",
            text: "I evaluate ideas, user needs, market positioning, revenue model, and growth potential together.",
          },
          {
            title: "Digital Growth",
            text: "I work on marketing, sales funnels, user acquisition, brand language, and performance-driven digital channels.",
          },
          {
            title: "Technical Execution",
            text: "I build frontend, backend, mobile, AI, data, and automation systems with a production-ready mindset.",
          },
        ];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_16%_18%,rgba(22,136,211,0.18),transparent_30%),radial-gradient(circle_at_80%_22%,rgba(99,102,241,0.10),transparent_28%),radial-gradient(circle_at_55%_80%,rgba(14,165,233,0.08),transparent_34%),linear-gradient(180deg,rgba(255,255,255,1),rgba(248,250,252,0.96))] dark:bg-[radial-gradient(circle_at_16%_18%,rgba(22,136,211,0.28),transparent_30%),radial-gradient(circle_at_80%_22%,rgba(99,102,241,0.18),transparent_28%),radial-gradient(circle_at_55%_80%,rgba(14,165,233,0.14),transparent_34%),linear-gradient(180deg,rgba(11,13,18,1),rgba(15,23,42,0.96))]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(148,163,184,0.13)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.13)_1px,transparent_1px)] bg-[size:88px_88px] opacity-30" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,transparent_0%,transparent_42%,rgba(22,136,211,0.08)_43%,transparent_44%,transparent_100%)]" />

        <div className="absolute right-[10%] top-[24%] -z-10 hidden h-72 w-72 rounded-full border border-brand-600/10 lg:block" />
        <div className="absolute right-[17%] top-[31%] -z-10 hidden h-36 w-36 rounded-full border border-brand-600/15 lg:block" />
        <div className="absolute right-[14%] top-[39%] -z-10 hidden h-2 w-2 rounded-full bg-brand-600/50 shadow-[0_0_32px_rgba(22,136,211,0.75)] lg:block" />

        <div className="container-page flex min-h-[calc(100vh-76px)] items-center py-20">
          <div className="max-w-6xl">
            <h1 className="max-w-5xl text-6xl font-bold tracking-[-0.06em] text-ink dark:text-cloud sm:text-7xl lg:text-8xl">
              Mehmet Eren Korkmaz
            </h1>

            <p className="mt-6 text-lg font-semibold tracking-[-0.01em] text-ink dark:text-cloud sm:text-xl">
              Founder of{" "}
              <a
                href={adsenza.url}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1 text-brand-600 underline decoration-brand-600/30 underline-offset-4 transition hover:decoration-brand-600 dark:text-brand-100"
              >
                Adsenza Agency
                <ArrowUpRight className="h-4 w-4" aria-hidden />
                <span className="sr-only">{locale === "tr" ? "(yeni sekmede açılır)" : "(opens in a new tab)"}</span>
              </a>
            </p>

            <p className="mt-6 max-w-4xl text-xl leading-9 text-muted sm:text-2xl sm:leading-10">
              {heroText}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={pathForLocale("/projects", locale)}>
                {t.primaryCta}
              </ButtonLink>

              <ButtonLink href={pathForLocale("/about", locale)} variant="secondary">
                {locale === "tr" ? "Özgeçmişi Gör" : "View Resume"}
              </ButtonLink>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {domains.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-line bg-surface/75 p-5 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-ink dark:text-cloud">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section title={locale === "tr" ? "Profesyonel Profil" : "Professional Profile"}>
        <Card className="p-7 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-100">
                {locale === "tr" ? "Özgeçmiş ve kariyer" : "Resume and career"}
              </p>

              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-ink dark:text-cloud sm:text-4xl">
                {locale === "tr"
                  ? "Mühendislik, ürün, pazarlama ve büyüme tarafındaki deneyimimi detaylı inceleyin."
                  : "Explore my experience across engineering, product, marketing, and growth."}
              </h2>

              <p className="mt-5 max-w-3xl text-base leading-8 text-muted">
                {locale === "tr"
                  ? "Kariyer yolculuğum; yazılım geliştirme, AI tabanlı sistemler, dijital ürün yönetimi, iş geliştirme, kullanıcı kazanımı ve büyüme stratejileri etrafında şekilleniyor. Deneyim, eğitim, teknik yetkinlikler ve yönetim perspektifimi Hakkımda sayfasında daha detaylı bulabilirsiniz."
                  : "My career journey is shaped around software development, AI-based systems, digital product management, business development, user acquisition, and growth strategies. You can find my experience, education, technical capabilities, and leadership perspective in more detail on the About page."}
              </p>
            </div>

            <ButtonLink href={pathForLocale("/about", locale)} variant="secondary">
              {locale === "tr" ? "Özgeçmişi Gör" : "View Resume"}
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Card>
      </Section>

      <Section title={locale === "tr" ? "Seçilmiş Projeler" : "Selected Projects"}>
        <div className="grid gap-4 md:grid-cols-2">
          {projects.slice(0, 4).map((project) => (
            <Card key={project.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-100">
                {project.category[locale]}
              </p>

              <h3 className="mt-3 text-xl font-semibold text-ink dark:text-cloud">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-muted">
                {project.summary[locale]}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line px-2.5 py-1 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Link
          href={pathForLocale("/projects", locale)}
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-100"
        >
          {locale === "tr" ? "Tüm projeleri gör" : "View all projects"}{" "}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Section>

      <Section title={locale === "tr" ? "Ne Üretiyorum?" : "What I Build"}>
        <div className="grid gap-4 md:grid-cols-3">
          {capabilityCards.map((item) => (
            <Card key={item.title} className="p-6">
              <h3 className="text-lg font-semibold text-ink dark:text-cloud">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={locale === "tr" ? "Teknoloji Yetkinlikleri" : "Technology Capabilities"}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techGroups.map((group) => (
            <Card key={group.title[locale]}>
              <h3 className="font-semibold text-ink dark:text-cloud">
                {group.title[locale]}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.slice(0, 8).map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line px-2.5 py-1 text-xs text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Link
          href={pathForLocale("/about", locale)}
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-100"
        >
          {locale === "tr" ? "Tüm yetkinlikleri ve kariyeri gör" : "View all capabilities and career"}{" "}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Section>

      <Section title={locale === "tr" ? "Uzmanlık Alanları" : "Specialization Areas"}>
        <div className="grid gap-4 md:grid-cols-2">
          {services.slice(0, 4).map((service) => (
            <Card key={service.title[locale]}>
              <h3 className="text-lg font-semibold text-ink dark:text-cloud">
                {service.title[locale]}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description[locale]}
              </p>
            </Card>
          ))}
        </div>

        <Link
          href={pathForLocale("/services", locale)}
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-100"
        >
          {locale === "tr" ? "Uzmanlık alanlarını incele" : "Explore specialization areas"}{" "}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Section>

      {posts.length > 0 && (
        <Section title={t.writingTitle}>
          <div className="grid gap-4 md:grid-cols-2">
            {posts.map((post) => (
              <Card key={post.slug}>
                <p className="text-xs text-muted">{post.readingTime}</p>

                <h3 className="mt-3 text-lg font-semibold text-ink dark:text-cloud">
                  {post.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted">
                  {post.description}
                </p>

                <Link
                  href={pathForLocale(`/blog/${post.slug}`, locale)}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 dark:text-brand-100"
                >
                  {locale === "tr" ? "Yazıyı oku" : "Read article"}{" "}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Section>
      )}

      <Section className="pb-16">
        <div className="panel rounded-lg p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="heading-lg">{t.contactTitle}</h2>
              <p className="body-lg mt-3 max-w-3xl">{t.contactText}</p>
            </div>

            <ButtonLink href={pathForLocale("/contact", locale)}>
              <Mail className="h-4 w-4" aria-hidden />
              {locale === "tr" ? "Mail Gönder" : "Send Mail"}
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}