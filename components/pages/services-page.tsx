import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { services } from "@/content/services";
import type { Locale } from "@/lib/i18n";
import { pathForLocale } from "@/lib/i18n";

export function ServicesPage({ locale }: { locale: Locale }) {
  const hero =
    locale === "tr"
      ? {
          eyebrow: "Uzmanlık Alanları",
          title:
            "AI, software engineering, ürün büyümesi ve dijital pazarlamayı tek stratejide birleştiriyorum.",
          text:
            "Teknik üretimi yalnızca kod geliştirme olarak değil; ürün, kullanıcı, veri, otomasyon, pazarlama, satış ve büyüme hedefleriyle birlikte ele alıyorum. AI destekli ürünler, web ve mobil platformlar, marketplace sistemleri, e-ticaret yapıları, servis mimarileri ve büyüme odaklı dijital ürünler geliştirebiliyorum.",
        }
      : {
          eyebrow: "Specialization Areas",
          title:
            "I combine AI, software engineering, product growth, and digital marketing under one strategy.",
          text:
            "I approach technical execution not only as software development, but together with product, users, data, automation, marketing, sales, and growth goals. I build AI-powered products, web and mobile platforms, marketplace systems, e-commerce structures, service architectures, and growth-oriented digital products.",
        };

  const pillars =
    locale === "tr"
      ? [
          {
            title: "AI Engineering",
            text: "Model eğitimi, computer vision, NLP, voice AI, servisleştirme ve ürün entegrasyonu.",
          },
          {
            title: ".NET & Software Architecture",
            text: "C#, ASP.NET Core, API, SQL, backend mimarisi, web sistemleri ve yönetim panelleri.",
          },
          {
            title: "Growth & Marketing",
            text: "Marka, kullanıcı kazanımı, dijital marketing, satış hunisi ve iş geliştirme.",
          },
        ]
      : [
          {
            title: "AI Engineering",
            text: "Model training, computer vision, NLP, voice AI, service deployment, and product integration.",
          },
          {
            title: ".NET & Software Architecture",
            text: "C#, ASP.NET Core, APIs, SQL, backend architecture, web systems, and admin panels.",
          },
          {
            title: "Growth & Marketing",
            text: "Brand, user acquisition, digital marketing, sales funnel, and business development.",
          },
        ];

  const stackGroups =
    locale === "tr"
      ? [
          {
            title: "Programming Languages",
            items: ["C#", "C++", "Python", "TypeScript", "JavaScript", "PHP", "Dart", "SQL"],
          },
          {
            title: "Backend & API",
            items: ["ASP.NET Core", ".NET", "Flask", "FastAPI", "REST API", "Authentication", "Admin Panel"],
          },
          {
            title: "Frontend & Mobile",
            items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Bootstrap", "Flutter"],
          },
          {
            title: "AI & Data",
            items: ["TensorFlow", "OpenCV", "YOLO", "CNN", "NLP", "Model Training", "Model Serving", "Data Processing"],
          },
          {
            title: "Database & Systems",
            items: ["SQL", "MySQL", "SQLite", "Database Design", "Indexing", "Reporting", "Automation"],
          },
          {
            title: "Growth & Marketing",
            items: ["Digital Marketing", "Growth Strategy", "SEO", "Content Strategy", "Brand Positioning", "Go-to-Market"],
          },
        ]
      : [
          {
            title: "Programming Languages",
            items: ["C#", "C++", "Python", "TypeScript", "JavaScript", "PHP", "Dart", "SQL"],
          },
          {
            title: "Backend & API",
            items: ["ASP.NET Core", ".NET", "Flask", "FastAPI", "REST API", "Authentication", "Admin Panel"],
          },
          {
            title: "Frontend & Mobile",
            items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "Bootstrap", "Flutter"],
          },
          {
            title: "AI & Data",
            items: ["TensorFlow", "OpenCV", "YOLO", "CNN", "NLP", "Model Training", "Model Serving", "Data Processing"],
          },
          {
            title: "Database & Systems",
            items: ["SQL", "MySQL", "SQLite", "Database Design", "Indexing", "Reporting", "Automation"],
          },
          {
            title: "Growth & Marketing",
            items: ["Digital Marketing", "Growth Strategy", "SEO", "Content Strategy", "Brand Positioning", "Go-to-Market"],
          },
        ];

  const stackHighlights = [
    "C#",
    "C++",
    "ASP.NET Core",
    ".NET",
    "Python",
    "TypeScript",
    "React",
    "Next.js",
    "Flutter",
    "SQL",
    "MySQL",
    "SQLite",
    "TensorFlow",
    "OpenCV",
    "YOLO",
    "Flask",
    "FastAPI",
    "REST API",
    "Digital Marketing",
    "Growth",
  ];

  return (
    <>
      <Section eyebrow={hero.eyebrow} title={hero.title}>
        <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
          <Card className="p-7 sm:p-9">
            <p className="max-w-4xl text-lg leading-9 text-muted sm:text-xl">
              {hero.text}
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {stackHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink dark:text-cloud"
                >
                  {item}
                </span>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-7 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-100">
                {locale === "tr" ? "Konumlandırma" : "Positioning"}
              </p>

              <h2 className="mt-4 text-2xl font-semibold leading-tight text-ink dark:text-cloud">
                AI Builder · Software Engineer · Growth & Marketing Mindset
              </h2>

              <p className="mt-5 text-sm leading-7 text-muted">
                {locale === "tr"
                  ? "C#, C++, .NET, Python, AI servisleri, ürün stratejisi ve dijital büyümeyi aynı üretim yaklaşımında birleştiriyorum."
                  : "I combine C#, C++, .NET, Python, AI services, product strategy, and digital growth in one execution approach."}
              </p>
            </div>

            <div className="mt-8 grid gap-3 border-t border-line pt-6">
              {[
                locale === "tr" ? ["Odak", "AI + Software + Growth"] : ["Focus", "AI + Software + Growth"],
                locale === "tr" ? ["Backend", "C# / .NET / SQL"] : ["Backend", "C# / .NET / SQL"],
                locale === "tr" ? ["Çıktı", "Ürünleşebilir sistemler"] : ["Output", "Product-ready systems"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 text-sm">
                  <span className="text-muted">{label}</span>
                  <span className="text-right font-semibold text-ink dark:text-cloud">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section title={locale === "tr" ? "Ana Yetkinlik Ekseni" : "Core Capability Axis"}>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => (
            <Card key={pillar.title} className="p-6">
              <h2 className="text-lg font-semibold text-ink dark:text-cloud">
                {pillar.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{pillar.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={locale === "tr" ? "Teknik Stack ve Yetkinlikler" : "Technical Stack and Capabilities"}>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stackGroups.map((group) => (
            <Card key={group.title} className="p-6">
              <h2 className="text-lg font-semibold text-ink dark:text-cloud">
                {group.title}
              </h2>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={locale === "tr" ? "Uzmanlık Alanları" : "Specialization Areas"}>
        <div className="grid gap-5">
          {services.map((service, index) => (
            <Card key={service.title[locale]} className="overflow-hidden p-0">
              <div className="grid gap-0 lg:grid-cols-[0.38fr_1fr]">
                <div className="border-b border-line bg-muted/20 p-6 dark:bg-white/[0.03] lg:border-b-0 lg:border-r">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-600 dark:text-brand-100">
                    {String(index + 1).padStart(2, "0")}
                  </p>

                  <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-ink dark:text-cloud">
                    {service.title[locale]}
                  </h2>

                  <p className="mt-4 text-sm leading-7 text-muted">
                    {service.value[locale]}
                  </p>
                </div>

                <div className="p-6 sm:p-7">
                  <p className="text-base leading-8 text-muted">
                    {service.description[locale]}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-muted"
                      >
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

      <Section title={locale === "tr" ? "Nasıl çalışırım?" : "How I work"}>
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card className="p-7 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink dark:text-cloud">
              {locale === "tr"
                ? "Teknoloji kararlarını ürün ve büyüme hedefleriyle birlikte alırım."
                : "I make technology decisions together with product and growth goals."}
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted">
              {locale === "tr"
                ? "Bir sistemi geliştirirken yalnızca hangi teknolojinin kullanılacağına değil; o sistemin nasıl kullanıcı kazanacağına, nasıl yönetileceğine, nasıl ölçekleneceğine, hangi verileri üreteceğine ve iş hedeflerine nasıl katkı sağlayacağına odaklanırım."
                : "When building a system, I focus not only on which technology to use, but also on how it will acquire users, how it will be managed, how it will scale, what data it will generate, and how it will contribute to business goals."}
            </p>
          </Card>

          <Card className="p-7 sm:p-8">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-ink dark:text-cloud">
              {locale === "tr"
                ? "AI sistemlerini gerçek ürün deneyimine bağlarım."
                : "I connect AI systems to real product experiences."}
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted">
              {locale === "tr"
                ? "Model eğitimi, servis mimarisi, API tasarımı, frontend entegrasyonu, kullanıcı akışı ve ticari değer tarafını birlikte düşünürüm. Amaç sadece model çalıştırmak değil; AI çıktısını kullanıcıya değer üreten bir ürün özelliğine dönüştürmektir."
                : "I think about model training, service architecture, API design, frontend integration, user flow, and commercial value together. The goal is not only to run a model, but to turn AI output into a product feature that creates value for users."}
            </p>
          </Card>
        </div>
      </Section>

      <Section className="pb-16">
        <div className="panel rounded-lg p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="heading-lg">
                {locale === "tr"
                  ? "AI, yazılım veya büyüme odaklı bir ürün üzerine konuşalım."
                  : "Let’s talk about an AI, software, or growth-focused product."}
              </h2>

              <p className="body-lg mt-3 max-w-3xl">
                {locale === "tr"
                  ? "C#, C++, .NET, Python, web, mobil, AI servisleri, e-ticaret, marketplace, otomasyon, dijital marketing veya ürün büyümesi tarafında uçtan uca değer üretebilirim."
                  : "I can create end-to-end value across C#, C++, .NET, Python, web, mobile, AI services, e-commerce, marketplaces, automation, digital marketing, and product growth."}
              </p>
            </div>

            <ButtonLink href={pathForLocale("/contact", locale)}>
              {locale === "tr" ? "İletişime Geç" : "Contact Me"}
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}