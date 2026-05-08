import type { Locale } from "@/lib/i18n";

export type LocalizedItem = {
  tr: string;
  en: string;
};

export const navItems = {
  tr: [
    { href: "/", label: "Ana Sayfa" },
    { href: "/about", label: "Hakkımda" },
    { href: "/projects", label: "Projeler" },
    { href: "/services", label: "Uzmanlık" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "İletişim" }
  ],
  en: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/services", label: "Expertise" },
    { href: "/blog", label: "Blog" },
    { href: "/contact", label: "Contact" }
  ]
};

export const profile = {
  tr: {
    heroKicker: "Full-Stack Software & AI Engineer",
    title: "Mehmet Eren Korkmaz",
    role: "Software Engineer • Full-Stack Engineer • AI Engineer",
    summary:
      "AI, yazılım geliştirme ve ürün mühendisliği kesişiminde; ölçeklenebilir web, mobil ve yapay zekâ destekli sistemler geliştiren bir yazılım mühendisiyim. Full-stack geliştirme, computer vision, NLP, automation, backend architecture ve modern ürün geliştirme süreçlerine odaklanıyorum.",
    primaryCta: "Projeleri Gör",
    secondaryCta: "İletişime Geç",
    currentTitle: "Şu an",
    currentRole: "Software Engineer → Head of Marketing",
    currentCompany: "Bitparo Teknoloji A.Ş.",
    currentPeriod: "Temmuz 2025 - Günümüz",
    currentFocus: [
      "Zanthex: NLP, TTS, voice processing ve AI iletişim akışları",
      "SalonMerkezi: marketplace, Flutter mobil uygulama ve büyüme stratejisi",
      "Chatbot, veri analizi, raporlama ve tahmine dayalı modelleme sistemleri"
    ],
    stats: [
      { value: "2025", label: "Software Engineering mezunu" },
      { value: "3", label: "profesyonel deneyim/staj" },
      { value: "8+", label: "gerçek proje ve ürün sistemi" },
      { value: "AI + Growth", label: "teknik ve ürün odağı" }
    ],
    aboutTitle: "Hakkımda",
    about:
      "Mehmet Eren Korkmaz, yapay zekâ, full-stack yazılım geliştirme ve ürün mühendisliği alanlarında gerçek ürün deneyimine sahip bir Software Engineer’dır. Web, mobil ve AI tabanlı sistemlerin geliştirilmesinde; frontend, backend, veri işleme, otomasyon, computer vision ve NLP odaklı çözümler üzerinde çalışır.\n\nTeknik yaklaşımını yalnızca kod yazmakla sınırlamaz; ürünün ölçeklenebilirliği, kullanıcı deneyimi, iş modeli ve büyüme potansiyeliyle birlikte değerlendirir. Bu sayede yazılım mühendisliği, yapay zekâ ve ürün geliştirme süreçlerini bütünsel bir bakış açısıyla ele alır.\n\nReact, TypeScript, ASP.NET Core, Python, Flask, Flutter, TensorFlow, OpenCV, YOLO, SQL ve modern web teknolojileriyle; ölçeklenebilir, sürdürülebilir ve kullanıcı odaklı dijital ürünler geliştirmeye odaklanır.",
    experienceTitle: "Deneyim",
    educationTitle: "Eğitim",
    projectsTitle: "Seçilmiş Projeler",
    expertiseTitle: "Teknik Yetkinlikler",
    servicesTitle: "Uzmanlık Alanları",
    writingTitle: "Kısa Notlar",
    contactTitle: "Bir ürün, AI sistemi veya yazılım projesi konuşalım.",
    contactText:
      "AI odaklı ürünler, full-stack uygulamalar, marketplace platformları, mobil uygulamalar ve ürün büyümesi üzerine iş birlikleri için bana ulaşabilirsin."
  },
  en: {
    heroKicker: "Full-Stack Software & AI Engineer",
    title: "Mehmet Eren Korkmaz",
    role: "Software Engineer • Full-Stack Engineer • AI Engineer",
    summary:
      "I am a software engineer building scalable web, mobile, and AI-powered systems at the intersection of AI, software development, and product engineering. I focus on full-stack development, computer vision, NLP, automation, backend architecture, and modern product development.",
    primaryCta: "View Projects",
    secondaryCta: "Contact Me",
    currentTitle: "Current",
    currentRole: "Software Engineer → Head of Marketing",
    currentCompany: "Bitparo Teknoloji A.Ş.",
    currentPeriod: "July 2025 - Present",
    currentFocus: [
      "Zanthex: NLP, TTS, voice processing, and AI communication flows",
      "SalonMerkezi: marketplace, Flutter mobile app, and growth strategy",
      "Chatbots, data analysis, reporting, and predictive modeling systems"
    ],
    stats: [
      { value: "2025", label: "Software Engineering graduate" },
      { value: "3", label: "professional/internship experiences" },
      { value: "8+", label: "real projects and product systems" },
      { value: "AI + Growth", label: "technical and product focus" }
    ],
    aboutTitle: "About",
    about:
      "Mehmet Eren Korkmaz is a Software Engineer with real product experience across artificial intelligence, full-stack software development, and product engineering. He works on web, mobile, and AI-based systems with a focus on frontend, backend, data processing, automation, computer vision, and NLP-driven solutions.\n\nHis technical approach is not limited to writing code. He evaluates software together with scalability, user experience, business model, and growth potential. This allows him to approach software engineering, AI engineering, and product development with a holistic perspective.\n\nWith React, TypeScript, ASP.NET Core, Python, Flask, Flutter, TensorFlow, OpenCV, YOLO, SQL, and modern web technologies, he focuses on building scalable, maintainable, and user-centered digital products.",
    experienceTitle: "Experience",
    educationTitle: "Education",
    projectsTitle: "Selected Projects",
    expertiseTitle: "Technical Expertise",
    servicesTitle: "Expertise Areas",
    writingTitle: "Short Notes",
    contactTitle: "Let’s talk about a product, AI system, or software project.",
    contactText:
      "Reach out for collaborations around AI products, full-stack applications, marketplace platforms, mobile apps, and product growth."
  }
} satisfies Record<Locale, Record<string, unknown>>;

export const experience = [
  {
    company: "Bitparo Teknoloji A.Ş.",
    location: "İstanbul, Türkiye",
    period: { tr: "Temmuz 2025 - Günümüz", en: "July 2025 - Present" },
    role: { tr: "Software Engineer → Head of Marketing", en: "Software Engineer → Head of Marketing" },
    bullets: {
      tr: [
        "Zanthex ve SalonMerkezi ürünlerinin sıfırdan geliştirilmesi ve büyütülmesinde uçtan uca rol aldı.",
        "NLP, TTS, voice processing, prompt engineering ve AI otomasyon sistemleri üzerinde çalıştı.",
        "Backend/frontend geliştirme, scalable API yapıları ve Flutter mobil uygulama geliştirme süreçlerine katkı verdi.",
        "Marketplace büyümesi, kullanıcı kazanımı, dönüşüm optimizasyonu ve ürün konumlandırma stratejilerinde aktif rol aldı."
      ],
      en: [
        "Played an end-to-end role in building and scaling Zanthex and SalonMerkezi from the ground up.",
        "Worked on NLP, TTS, voice processing, prompt engineering, and AI automation systems.",
        "Contributed to backend/frontend development, scalable API structures, and Flutter mobile app development.",
        "Took an active role in marketplace growth, user acquisition, conversion optimization, and product positioning."
      ]
    }
  },
  {
    company: "Adfacten",
    location: "İstanbul, Türkiye",
    period: { tr: "Temmuz 2024 - Eylül 2024", en: "July 2024 - September 2024" },
    role: { tr: "Full-Stack Developer Intern", en: "Full-Stack Developer Intern" },
    bullets: {
      tr: [
        "Web geliştirme projelerinde backend ve frontend taraflarına katkı sağladı.",
        "RESTful API entegrasyonu, veritabanı yönetimi ve layered architecture pratikleri üzerinde çalıştı."
      ],
      en: [
        "Contributed to backend and frontend sides of web development projects.",
        "Worked on RESTful API integration, database management, and layered architecture practices."
      ]
    }
  },
  {
    company: "Kadoil",
    location: "İstanbul, Türkiye",
    period: { tr: "Haziran 2023 - Ağustos 2023", en: "June 2023 - August 2023" },
    role: { tr: "Full-Stack Developer & IT Specialist Intern", en: "Full-Stack Developer & IT Specialist Intern" },
    bullets: {
      tr: [
        "JavaScript ve React kullanarak web tabanlı projelerde full-stack geliştirici olarak görev aldı.",
        "Dinamik arayüz geliştirme, IT operasyonları ve network altyapısı süreçlerinde deneyim kazandı."
      ],
      en: [
        "Worked as a full-stack developer on web-based projects using JavaScript and React.",
        "Gained experience in dynamic interface development, IT operations, and network infrastructure."
      ]
    }
  }
];

export const education = [
  {
    school: "Bandırma Onyedi Eylül University",
    degree: {
      tr: "Yazılım Mühendisliği Lisans",
      en: "Bachelor of Science in Software Engineering"
    },
    location: "Balıkesir, Türkiye",
    period: "09/2021 - 06/2025",
    details: {
      tr: [
        "Mezuniyet tamamlandı.",
        "Software architecture, algorithms, system development, AI, image processing, cybersecurity ve network security alanlarında akademik altyapı."
      ],
      en: [
        "Completed graduation.",
        "Academic foundation in software architecture, algorithms, system development, AI, image processing, cybersecurity, and network security."
      ]
    }
  }
];

export const languages = [
  { name: { tr: "Türkçe", en: "Turkish" }, level: { tr: "Ana dil", en: "Native" } },
  { name: { tr: "İngilizce", en: "English" }, level: "B1" }
];

export const expertise = {
  tr: [
    "Yazılım Mühendisliği",
    "Full-Stack Geliştirme",
    "AI Engineering",
    "Computer Vision",
    "NLP & TTS",
    "Voice AI",
    "Backend API",
    "React Frontend",
    "Flutter Mobile",
    "Marketplace Systems",
    "Product Growth",
    "Automation Systems"
  ],
  en: [
    "Software Engineering",
    "Full-Stack Development",
    "AI Engineering",
    "Computer Vision",
    "NLP & TTS",
    "Voice AI",
    "Backend APIs",
    "React Frontend",
    "Flutter Mobile",
    "Marketplace Systems",
    "Product Growth",
    "Automation Systems"
  ]
};

export const techGroups = [
  {
    title: { tr: "AI & Computer Vision", en: "AI & Computer Vision" },
    items: ["Python", "TensorFlow", "OpenCV", "YOLO", "CNNs", "Machine Learning"]
  },
  {
    title: { tr: "Voice AI", en: "Voice AI" },
    items: ["TTS", "Low-latency Audio", "NLP", "Prompt Engineering", "API Integrations"]
  },
  {
    title: { tr: "Backend", en: "Backend" },
    items: ["ASP.NET Core", "C#", "PHP", "Python Flask", "REST APIs", "SQL"]
  },
  {
    title: { tr: "Frontend & Mobile", en: "Frontend & Mobile" },
    items: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Bootstrap", "Flutter"]
  },
  {
    title: { tr: "Database & System Design", en: "Database & System Design" },
    items: ["SQL", "MariaDB", "Firebase", "SQLite", "Data Modeling"]
  },
  {
    title: { tr: "Tools", en: "Tools" },
    items: ["Docker", "Git", "Postman"]
  }
];
