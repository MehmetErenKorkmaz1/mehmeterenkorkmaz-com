import type { Locale } from "@/lib/i18n";

type LocalizedText = Record<Locale, string>;

export type Service = {
  title: LocalizedText;
  description: LocalizedText;
  technologies: string[];
  value: LocalizedText;
};

export const services: Service[] = [
  {
    title: {
      tr: "Full-Stack Software Engineering",
      en: "Full-Stack Software Engineering",
    },
    description: {
      tr: "React, TypeScript, Next.js, ASP.NET Core, PHP, Flask, REST API, SQL ve modern web teknolojileriyle uçtan uca web uygulamaları, yönetim panelleri, ürün altyapıları ve ölçeklenebilir backend sistemleri geliştirme.",
      en: "End-to-end web applications, admin panels, product infrastructures, and scalable backend systems using React, TypeScript, Next.js, ASP.NET Core, PHP, Flask, REST APIs, SQL, and modern web technologies.",
    },
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "ASP.NET Core",
      "PHP",
      "Flask",
      "REST API",
      "SQL",
      "MySQL",
      "SQLite",
      "JavaScript",
      "HTML",
      "CSS",
      "Bootstrap",
      "Tailwind CSS",
    ],
    value: {
      tr: "Sadece çalışan ekranlar değil; sürdürülebilir, yönetilebilir ve büyümeye hazır yazılım mimarileri üretirim.",
      en: "I build not only working interfaces, but sustainable, manageable, and growth-ready software architectures.",
    },
  },
  {
    title: {
      tr: "AI Software Development & Model Integration",
      en: "AI Software Development & Model Integration",
    },
    description: {
      tr: "Yapay zekâ modellerini gerçek ürün akışlarına bağlayan servisler, API yapıları, inference süreçleri, model entegrasyonları ve otomasyon sistemleri geliştirme. Computer vision, NLP, recommendation, voice AI ve prompt engineering odaklı AI yazılım geliştirme.",
      en: "Developing services, API layers, inference workflows, model integrations, and automation systems that connect AI models to real product flows. AI software development focused on computer vision, NLP, recommendation, voice AI, and prompt engineering.",
    },
    technologies: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "YOLO",
      "CNN",
      "NLP",
      "Prompt Engineering",
      "Model Training",
      "Model Serving",
      "Flask API",
      "FastAPI",
      "Automation",
      "Data Processing",
    ],
    value: {
      tr: "AI projelerini demo seviyesinde bırakmadan; kullanılabilir, servisleşmiş ve ürüne entegre edilmiş sistemlere dönüştürürüm.",
      en: "I turn AI projects from demos into usable, service-based, product-integrated systems.",
    },
  },
  {
    title: {
      tr: "Voice AI & Conversational Automation",
      en: "Voice AI & Conversational Automation",
    },
    description: {
      tr: "Voice AI, TTS, STT, konuşma akışları, çağrı otomasyonu, müşteri iletişimi, randevu, satış, destek ve takip süreçleri için AI destekli conversational sistemler tasarlama ve geliştirme.",
      en: "Designing and developing AI-powered conversational systems for Voice AI, TTS, STT, conversation flows, call automation, customer communication, appointments, sales, support, and follow-up processes.",
    },
    technologies: [
      "Voice AI",
      "TTS",
      "STT",
      "NLP",
      "Conversation Design",
      "Prompt Architecture",
      "API Integration",
      "Automation",
      "CRM Flows",
    ],
    value: {
      tr: "İşletmelerin tekrar eden iletişim süreçlerini azaltan, ölçeklenebilir ve ölçülebilir AI iletişim sistemleri kurgularım.",
      en: "I design scalable and measurable AI communication systems that reduce repetitive communication workflows for businesses.",
    },
  },
  {
    title: {
      tr: "Mobile App Development",
      en: "Mobile App Development",
    },
    description: {
      tr: "Flutter ile marketplace, SaaS, ürün platformları ve backend bağlantılı mobil uygulamalar geliştirme. API entegrasyonu, kullanıcı akışları, onboarding, performans ve mobil ürün deneyimi odaklı geliştirme.",
      en: "Developing Flutter mobile applications for marketplaces, SaaS products, product platforms, and backend-connected systems. Focused on API integration, user flows, onboarding, performance, and mobile product experience.",
    },
    technologies: [
      "Flutter",
      "Dart",
      "REST API",
      "Firebase",
      "Mobile UI",
      "Onboarding",
      "Authentication",
      "Push Notifications",
    ],
    value: {
      tr: "Web ürünlerini mobil deneyime taşırken ürün mantığını, veri akışını ve büyüme potansiyelini korurum.",
      en: "I bring web products into mobile experiences while preserving product logic, data flow, and growth potential.",
    },
  },
  {
    title: {
      tr: "E-Commerce & Recommendation Systems",
      en: "E-Commerce & Recommendation Systems",
    },
    description: {
      tr: "Ürün listeleme, kategori, sepet, checkout, kullanıcı hesabı, admin paneli, sipariş yönetimi ve AI destekli kişiselleştirilmiş ürün öneri sistemleri geliştirme. Dermacheck gibi cilt analizine göre ürün öneren ve satın alma akışına bağlanan AI + e-ticaret sistemleri.",
      en: "Developing product listing, category, cart, checkout, user account, admin panel, order management, and AI-powered personalized recommendation systems. AI + e-commerce systems like Dermacheck that recommend products based on skin analysis and connect them to purchase flows.",
    },
    technologies: [
      "E-Commerce",
      "Recommendation System",
      "React",
      "ASP.NET Core",
      "PHP",
      "SQL",
      "MySQL",
      "Cart",
      "Checkout",
      "Admin Panel",
      "AI Personalization",
    ],
    value: {
      tr: "Satın alma deneyimini yalnızca katalog yapısıyla değil; kişiselleştirme, veri ve AI destekli öneri mantığıyla güçlendiririm.",
      en: "I strengthen the purchase experience not only with catalog structures, but with personalization, data, and AI-powered recommendation logic.",
    },
  },
  {
    title: {
      tr: "Marketplace & Product Engineering",
      en: "Marketplace & Product Engineering",
    },
    description: {
      tr: "İşletme onboarding’i, hizmet listeleme, kullanıcı edinimi, dönüşüm optimizasyonu, admin akışları, mobil/web deneyimi ve marketplace büyümesi odağında platform geliştirme.",
      en: "Platform development focused on business onboarding, service listings, user acquisition, conversion optimization, admin flows, mobile/web experience, and marketplace growth.",
    },
    technologies: [
      "Marketplace",
      "React",
      "Flutter",
      "SQL",
      "Admin Panel",
      "Analytics",
      "User Acquisition",
      "Conversion",
      "Growth",
    ],
    value: {
      tr: "Marketplace ürünlerini sadece yazılım olarak değil; arz, talep, operasyon, pazarlama ve büyüme dengesiyle ele alırım.",
      en: "I approach marketplace products not only as software, but through the balance of supply, demand, operations, marketing, and growth.",
    },
  },
  {
    title: {
      tr: "Digital Marketing, Growth & Business Development",
      en: "Digital Marketing, Growth & Business Development",
    },
    description: {
      tr: "Dijital pazarlama, marka konumlandırması, kullanıcı kazanımı, satış hunisi, kampanya stratejisi, içerik dili, performans kanalları, pazar analizi ve iş geliştirme süreçlerini ürün stratejisiyle birlikte yönetme.",
      en: "Managing digital marketing, brand positioning, user acquisition, sales funnels, campaign strategy, content language, performance channels, market analysis, and business development together with product strategy.",
    },
    technologies: [
      "Digital Marketing",
      "Growth Strategy",
      "Brand Positioning",
      "User Acquisition",
      "Sales Funnel",
      "Go-to-Market",
      "Analytics",
      "SEO",
      "Content Strategy",
      "Business Development",
    ],
    value: {
      tr: "Teknik ürünü pazara taşıyan; marka, kanal, kullanıcı ve gelir tarafını birlikte düşünen büyüme stratejileri oluştururum.",
      en: "I build growth strategies that bring technical products to market by combining brand, channels, users, and revenue thinking.",
    },
  },
  {
    title: {
      tr: "Data, Automation & Reporting Systems",
      en: "Data, Automation & Reporting Systems",
    },
    description: {
      tr: "Veri toplama, crawler sistemleri, raporlama, otomasyon, operasyonel dashboard, indeksleme, veri temizleme ve karar destek süreçleri için yazılım çözümleri geliştirme.",
      en: "Developing software solutions for data collection, crawler systems, reporting, automation, operational dashboards, indexing, data cleaning, and decision-support workflows.",
    },
    technologies: [
      "Python",
      "BeautifulSoup",
      "Requests",
      "SQLite",
      "SQL",
      "Data Extraction",
      "Indexing",
      "Automation",
      "Reporting",
      "Dashboards",
    ],
    value: {
      tr: "Dağınık veriyi yönetilebilir bilgiye; tekrar eden işleri ise otomatik çalışan süreçlere dönüştürürüm.",
      en: "I turn scattered data into manageable insight and repetitive tasks into automated workflows.",
    },
  },
  {
    title: {
      tr: "Security Awareness & Backend Reliability",
      en: "Security Awareness & Backend Reliability",
    },
    description: {
      tr: "Temel güvenlik testleri, input validation, SQL injection farkındalığı, SSL kontrolleri, açık port analizi, backend güvenliği ve daha güvenilir web uygulamaları geliştirme yaklaşımı.",
      en: "Basic security testing, input validation, SQL injection awareness, SSL checks, open port analysis, backend security, and a more reliable web application development approach.",
    },
    technologies: [
      "Python",
      "Security Testing",
      "SQL Injection Testing",
      "SSL",
      "Socket",
      "Requests",
      "Input Validation",
      "Backend Security",
    ],
    value: {
      tr: "Ürünleri geliştirirken yalnızca özellik üretmeye değil; güvenilirlik, veri güvenliği ve sistem dayanıklılığına da odaklanırım.",
      en: "While building products, I focus not only on features, but also on reliability, data security, and system resilience.",
    },
  },
];