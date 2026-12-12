import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { education, experience, languages, profile } from "@/content/profile";
import type { Locale } from "@/lib/i18n";
import { adsenza } from "@/lib/constants";

export function AboutPage({ locale }: { locale: Locale }) {
  const t = profile[locale];

  const intro =
    locale === "tr"
      ? {
          eyebrow: "Hakkımda",
          title:
            "Teknoloji, ürün, pazarlama ve büyümeyi aynı strateji altında birleştiren mühendis.",
          lead:
            "Ben Mehmet Eren Korkmaz. Yazılım mühendisliği, yapay zekâ, ürün geliştirme, dijital pazarlama ve iş geliştirme alanlarını birlikte yöneten; teknik üretimi doğrudan büyüme ve gelir hedefleriyle ilişkilendiren bir Software Engineer ve Growth/Product lideriyim.",
          second:
            "Bugün çalışmalarım yalnızca kod geliştirmekle sınırlı değil. Ürün stratejisi, marka konumlandırması, kullanıcı kazanımı, dijital marketing, satış kanalları, operasyonel süreçler ve AI destekli otomasyon sistemleri üzerinde CMO perspektifine yakın bir sorumluluk alıyorum.",
        }
      : {
          eyebrow: "About",
          title:
            "An engineer connecting technology, product, marketing, and growth under one strategy.",
          lead:
            "I’m Mehmet Eren Korkmaz, a Software Engineer and Growth/Product leader working across software engineering, artificial intelligence, product development, digital marketing, and business development. I connect technical execution directly with growth and revenue goals.",
          second:
            "My work today goes beyond writing code. I take responsibility across product strategy, brand positioning, user acquisition, digital marketing, sales channels, operational processes, and AI-powered automation systems with a CMO-level perspective.",
        };

  const principles =
    locale === "tr"
      ? [
          {
            title: "Teknik liderlik",
            text:
              "Frontend, backend, mobil, veri ve AI sistemlerinde teknik kararları ürünün ölçeklenebilirliği ve sürdürülebilirliğiyle birlikte değerlendiririm.",
          },
          {
            title: "Büyüme ve pazarlama",
            text:
              "Dijital pazarlama, kullanıcı edinimi, marka konumlandırması, satış hunisi ve kampanya stratejilerini ürün geliştirme sürecinin ayrılmaz parçası olarak ele alırım.",
          },
          {
            title: "İş geliştirme bakışı",
            text:
              "Ürünü yalnızca teknik bir çıktı olarak değil; gelir modeli, pazar ihtiyacı, operasyonel verimlilik ve uzun vadeli büyüme potansiyeliyle birlikte yönetirim.",
          },
        ]
      : [
          {
            title: "Technical leadership",
            text:
              "Across frontend, backend, mobile, data, and AI systems, I evaluate technical decisions together with scalability and long-term sustainability.",
          },
          {
            title: "Growth and marketing",
            text:
              "I treat digital marketing, user acquisition, brand positioning, sales funnels, and campaign strategy as core parts of the product development process.",
          },
          {
            title: "Business development mindset",
            text:
              "I manage products not only as technical outputs, but through revenue model, market need, operational efficiency, and long-term growth potential.",
          },
        ];

  const focusAreas =
    locale === "tr"
      ? [
          "Software Engineering",
          "AI Sistemleri",
          "Ürün Stratejisi",
          "Growth",
          "Dijital Marketing",
          "İş Geliştirme",
          "Marka Konumlandırması",
          "Otomasyon",
        ]
      : [
          "Software Engineering",
          "AI Systems",
          "Product Strategy",
          "Growth",
          "Digital Marketing",
          "Business Development",
          "Brand Positioning",
          "Automation",
        ];

  const leadership =
    locale === "tr"
      ? [
          {
            label: "Rol Perspektifi",
            value: "Engineering + CMO mindset",
          },
          {
            label: "Odak",
            value: "Ürün, büyüme, gelir",
          },
          {
            label: "Yaklaşım",
            value: "Strateji + uygulama",
          },
        ]
      : [
          {
            label: "Role Perspective",
            value: "Engineering + CMO mindset",
          },
          {
            label: "Focus",
            value: "Product, growth, revenue",
          },
          {
            label: "Approach",
            value: "Strategy + execution",
          },
        ];

  return (
    <>
      <Section eyebrow={intro.eyebrow} title={intro.title}>
        <div className="grid gap-5 lg:grid-cols-[1.45fr_0.75fr]">
          <Card className="space-y-6 p-7 sm:p-9">
            <p className="text-lg leading-9 text-muted sm:text-xl">
              {intro.lead}
            </p>

            <p className="text-base leading-8 text-muted">
              {intro.second}
            </p>

            <p className="text-base leading-8 text-muted">
              {locale === "tr" ? (
                <>
                  Aynı zamanda yazılım, e-ticaret, AI otomasyon ve performans pazarlaması alanlarında hizmet veren{" "}
                  <a href={adsenza.url} target="_blank" rel="noopener" className="font-semibold text-brand-600 underline underline-offset-4 dark:text-brand-100">
                    Adsenza Agency
                  </a>
                  {"'nin kurucusuyum (Founder of Adsenza Agency)."}
                </>
              ) : (
                <>
                  {"I'm also the Founder of "}
                  <a href={adsenza.url} target="_blank" rel="noopener" className="font-semibold text-brand-600 underline underline-offset-4 dark:text-brand-100">
                    Adsenza Agency
                  </a>
                  , a digital growth agency working across software, e-commerce, AI automation, and performance marketing.
                </>
              )}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink dark:text-cloud"
                >
                  {area}
                </span>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col justify-between p-7 sm:p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                {locale === "tr" ? "Konumlandırma" : "Positioning"}
              </p>

              <h2 className="mt-4 text-2xl font-semibold leading-tight text-ink dark:text-cloud">
                {locale === "tr"
                  ? "Founder of Adsenza Agency · Software Engineer · Growth Leader"
                  : "Founder of Adsenza Agency · Software Engineer · Growth Leader"}
              </h2>

              <p className="mt-5 text-sm leading-7 text-muted">
                {locale === "tr"
                  ? "Teknik üretimi; pazarlama, satış, marka, kullanıcı deneyimi ve gelir modeliyle birlikte ele alarak dijital ürünlerin büyüme tarafını da sahipleniyorum."
                  : "I own the growth side of digital products by combining technical execution with marketing, sales, brand, user experience, and revenue model thinking."}
              </p>
            </div>

            <div className="mt-8 grid gap-3 border-t border-line pt-6">
              {leadership.map((item) => (
                <div key={item.label} className="flex justify-between gap-4 text-sm">
                  <span className="text-muted">{item.label}</span>
                  <span className="text-right font-semibold text-ink dark:text-cloud">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      <Section title={locale === "tr" ? "Nasıl değer üretirim?" : "How I create value"}>
        <div className="grid gap-4 md:grid-cols-3">
          {principles.map((item) => (
            <Card key={item.title} className="p-6">
              <h2 className="text-lg font-semibold text-ink dark:text-cloud">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">
                {item.text}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={locale === "tr" ? "Yönetim ve büyüme perspektifi" : "Leadership and growth perspective"}>
        <Card className="p-7 sm:p-9">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-muted">
                {locale === "tr" ? "Stratejik rol" : "Strategic role"}
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-ink dark:text-cloud">
                {locale === "tr"
                  ? "Teknik üretimden pazara çıkışa kadar uçtan uca sahiplenme."
                  : "End-to-end ownership from technical execution to go-to-market."}
              </h2>
            </div>

            <p className="text-base leading-8 text-muted">
              {locale === "tr"
                ? "Zanthex ve SalonMerkezi gibi ürünlerde yalnızca yazılım geliştirme tarafında değil; ürünün pazara konumlandırılması, dijital kanalların yönetimi, müşteri edinimi, operasyonel akışların kurulması, raporlama ve büyüme stratejilerinin uygulanması tarafında da aktif sorumluluk aldım. Bu nedenle profilim klasik bir yazılım geliştiriciden ziyade, teknolojiyi iş hedeflerine bağlayan yönetici ve büyüme odaklı bir mühendislik profiline yakındır."
                : "In products such as Zanthex and SalonMerkezi, I have taken active responsibility not only in software development, but also in market positioning, digital channel management, customer acquisition, operational workflows, reporting, and growth strategy execution. This makes my profile closer to a management and growth-oriented engineering profile that connects technology with business goals, rather than a traditional software developer role."}
            </p>
          </div>
        </Card>
      </Section>

      <Section title={t.experienceTitle}>
        <div className="space-y-4">
          {experience.map((item) => (
            <Card key={item.company} className="p-6 sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[0.36fr_1fr]">
                <div>
                  <p className="text-sm text-muted">{item.period[locale]}</p>
                  <h2 className="mt-2 text-xl font-semibold text-ink dark:text-cloud">
                    {item.role[locale]}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-brand-600 dark:text-brand-100">
                    {item.company}
                  </p>
                  <p className="mt-1 text-sm text-muted">{item.location}</p>
                </div>

                <ul className="grid gap-3">
                  {item.bullets[locale].map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-7 text-muted">
                      <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-ink dark:bg-cloud" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title={t.educationTitle}>
        <div className="grid gap-4 lg:grid-cols-[1fr_0.5fr]">
          <Card className="p-6 sm:p-7">
            <p className="text-sm text-muted">{education[0].period}</p>
            <h2 className="mt-2 text-xl font-semibold text-ink dark:text-cloud">
              {education[0].degree[locale]}
            </h2>
            <p className="mt-2 text-sm font-medium text-brand-600 dark:text-brand-100">
              {education[0].school}
            </p>
            <p className="mt-1 text-sm text-muted">{education[0].location}</p>

            <ul className="mt-5 grid gap-2">
              {education[0].details[locale].map((detail) => (
                <li key={detail} className="text-sm leading-7 text-muted">
                  {detail}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6 sm:p-7">
            <h2 className="font-semibold text-ink dark:text-cloud">
              {locale === "tr" ? "Dil Bilgisi" : "Languages"}
            </h2>

            <div className="mt-4 grid gap-3">
              {languages.map((language) => (
                <div
                  key={language.name[locale]}
                  className="flex items-center justify-between border-b border-line pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="text-sm text-muted">{language.name[locale]}</span>
                  <span className="text-sm font-semibold text-ink dark:text-cloud">
                    {typeof language.level === "string"
                      ? language.level
                      : language.level[locale]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}