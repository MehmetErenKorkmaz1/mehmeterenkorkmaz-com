import type { Locale } from "@/lib/i18n";

type LocalizedText = Record<Locale, string>;

export type Project = {
  title: string;
  category: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  technologies: string[];
  tags: string[];
};

export const projects: Project[] = [
  {
    title: "Zanthex",
    category: {
      tr: "Voice AI & Conversational Automation Platform",
      en: "Voice AI & Conversational Automation Platform",
    },
    summary: {
      tr: "Voice AI, NLP, TTS/STT, çağrı otomasyonu, konuşma akışları ve AI destekli müşteri iletişimi üzerine geliştirilen yapay zekâ iletişim platformu.",
      en: "An AI communication platform built around Voice AI, NLP, TTS/STT, call automation, conversation flows, and AI-powered customer communication.",
    },
    details: {
      tr: "Zanthex; işletmelerin müşteri arama, bilgilendirme, randevu, satış, destek ve takip süreçlerini Voice AI ile otomatikleştirmesine odaklanan bir platform olarak ele alındı. Projede konuşma akışları, prompt mimarisi, servis entegrasyonları, API yapıları, otomasyon mantığı, kullanıcı senaryoları ve ürünleşme süreçleri üzerinde çalışıldı. Amaç yalnızca sesli yapay zekâ kullanmak değil; gerçek operasyonel süreçleri azaltan, ölçeklenebilir ve ölçülebilir bir AI iletişim sistemi oluşturmaktı.",
      en: "Zanthex was designed as a platform focused on automating customer calls, notifications, appointments, sales, support, and follow-up processes through Voice AI. The project involved conversation flows, prompt architecture, service integrations, API structures, automation logic, user scenarios, and productization. The goal was not only to use voice-based AI, but to build a scalable and measurable AI communication system that reduces real operational workload.",
    },
    technologies: [
      "Voice AI",
      "NLP",
      "TTS",
      "STT",
      "Prompt Engineering",
      "Conversation Design",
      "API Integrations",
      "Automation",
      "Product Strategy",
    ],
    tags: ["AI", "Voice", "Automation", "SaaS"],
  },
  {
    title: "SalonMerkezi",
    category: {
      tr: "Marketplace & Mobile Growth Platform",
      en: "Marketplace & Mobile Growth Platform",
    },
    summary: {
      tr: "Güzellik ve hizmet sektörüne yönelik web platformu, Flutter mobil uygulama, işletme onboarding’i, kullanıcı kazanımı ve marketplace büyümesi odağında geliştirilen dijital ürün.",
      en: "A digital marketplace product for the beauty and service industry, focused on web systems, Flutter mobile app development, business onboarding, user acquisition, and marketplace growth.",
    },
    details: {
      tr: "SalonMerkezi; işletmeler ile son kullanıcıları aynı platformda buluşturan bir marketplace ürünü olarak geliştirildi. Projede web platformu, mobil uygulama, işletme profilleri, hizmet listeleme, onboarding süreçleri, kullanıcı deneyimi, büyüme stratejisi, dijital pazarlama ve operasyonel yönetim taraflarında sorumluluk alındı. Ürün yalnızca teknik bir yazılım projesi olarak değil; pazara çıkış, kullanıcı edinimi, işletme kazanımı ve sürdürülebilir büyüme açısından bütünsel bir dijital ürün olarak ele alındı.",
      en: "SalonMerkezi was developed as a marketplace product connecting businesses and end-users on a single platform. Responsibilities included the web platform, mobile application, business profiles, service listings, onboarding flows, user experience, growth strategy, digital marketing, and operational management. The product was approached not merely as a software project, but as a complete digital product involving go-to-market, user acquisition, business acquisition, and sustainable growth.",
    },
    technologies: [
      "Flutter",
      "React",
      "Marketplace Architecture",
      "Mobile App",
      "Onboarding",
      "Growth",
      "Digital Marketing",
      "Product Management",
    ],
    tags: ["Marketplace", "Mobile", "Growth", "Product"],
  },
  {
    title: "Dermacheck",
    category: {
      tr: "AI Skin Analysis & E-Commerce Platform",
      en: "AI Skin Analysis & E-Commerce Platform",
    },
    summary: {
      tr: "TensorFlow, YOLO, CNN, Flask API, ASP.NET Core ve React ile geliştirilen; cilt analizi, kişiselleştirilmiş ürün önerisi ve e-ticaret akışını birleştiren AI tabanlı platform.",
      en: "An AI-powered platform combining skin analysis, personalized product recommendations, and e-commerce flows, developed with TensorFlow, YOLO, CNNs, Flask API, ASP.NET Core, and React.",
    },
    details: {
      tr: "Dermacheck; kullanıcıdan alınan yüz görüntüsünü analiz ederek cilt durumuna göre kişiselleştirilmiş bakım önerileri sunan ve önerilen ürünlerin satın alınabildiği uçtan uca bir AI + e-ticaret sistemidir. Projede görüntü işleme, model eğitimi, veri hazırlama, Flask tabanlı AI servisleri, ASP.NET Core backend, React frontend, ürün öneri mantığı, kullanıcı akışları ve satın alma senaryoları birlikte kurgulandı. Sistem; computer vision, yapay zekâ servisleri, API mimarisi ve ticari ürün deneyimini tek platformda birleştirmektedir.",
      en: "Dermacheck is an end-to-end AI + e-commerce system that analyzes a user’s facial image, provides personalized skincare recommendations based on skin condition, and enables users to purchase recommended products. The project combined image processing, model training, data preparation, Flask-based AI services, ASP.NET Core backend, React frontend, product recommendation logic, user flows, and purchase scenarios. The system brings together computer vision, AI services, API architecture, and commercial product experience in one platform.",
    },
    technologies: [
      "TensorFlow",
      "YOLO",
      "CNN",
      "Computer Vision",
      "Model Training",
      "Flask API",
      "ASP.NET Core",
      "React",
      "SQLite",
      "E-Commerce",
      "Recommendation System",
    ],
    tags: ["Computer Vision", "AI", "E-Commerce", "API"],
  },
  {
    title: "AI Service & API Architecture",
    category: {
      tr: "AI Services & Backend Systems",
      en: "AI Services & Backend Systems",
    },
    summary: {
      tr: "Yapay zekâ modellerini backend servislerine bağlayan, API tabanlı, ölçeklenebilir ve ürünleştirilebilir AI servis mimarileri.",
      en: "API-based, scalable, and product-ready AI service architectures that connect machine learning models with backend systems.",
    },
    details: {
      tr: "Farklı AI senaryolarında model çıktılarının gerçek ürün akışlarına bağlanabilmesi için API servisleri, veri işleme katmanları, backend entegrasyonları ve otomasyon yapıları geliştirildi. Bu yaklaşım; model eğitimi, inference süreçleri, veri hazırlama, servisleştirme, endpoint tasarımı ve frontend/backend entegrasyonunu kapsar. Amaç, yapay zekâyı yalnızca deneysel bir model olarak bırakmadan, gerçek kullanıcıların kullanabileceği ürün özelliklerine dönüştürmektir.",
      en: "API services, data processing layers, backend integrations, and automation structures were developed to connect AI model outputs with real product workflows. This approach includes model training, inference processes, data preparation, service deployment, endpoint design, and frontend/backend integration. The goal is to turn AI from an experimental model into usable product features for real users.",
    },
    technologies: [
      "Python",
      "Flask",
      "FastAPI",
      "ASP.NET Core",
      "REST API",
      "Model Serving",
      "Data Processing",
      "Automation",
      "Backend Architecture",
    ],
    tags: ["AI Services", "API", "Backend", "Automation"],
  },
  {
    title: "Web Crawler & Indexing Tool",
    category: {
      tr: "Crawler, Data Extraction & Indexing",
      en: "Crawler, Data Extraction & Indexing",
    },
    summary: {
      tr: "BeautifulSoup, Requests ve SQLite ile geliştirilen; veri toplama, içerik çıkarımı, indeksleme ve arama akışlarını destekleyen modüler crawler aracı.",
      en: "A modular crawler tool built with BeautifulSoup, Requests, and SQLite, supporting data collection, content extraction, indexing, and search workflows.",
    },
    details: {
      tr: "Bu proje; belirli kaynaklardan veri çıkarma, tekrar kontrolü, içerik temizleme, SQLite üzerinde indeksleme ve basit arayüz üzerinden crawl/search akışlarını tetikleme özellikleri içerir. Veri odaklı ürünlerde kullanılabilecek araştırma, analiz, içerik toplama ve otomasyon süreçlerine temel oluşturacak şekilde tasarlanmıştır.",
      en: "This project includes data extraction from selected sources, duplicate checking, content cleaning, SQLite-based indexing, and triggering crawl/search workflows through a simple interface. It was designed as a foundation for research, analysis, content collection, and automation workflows in data-driven products.",
    },
    technologies: [
      "Python",
      "BeautifulSoup",
      "Requests",
      "SQLite",
      "Data Extraction",
      "Indexing",
      "Search",
    ],
    tags: ["Python", "Crawler", "Data", "Indexing"],
  },
  {
    title: "Dynamic Web Systems",
    category: {
      tr: "PHP, SQL & Admin Panel Systems",
      en: "PHP, SQL & Admin Panel Systems",
    },
    summary: {
      tr: "Kadomatik, Taşımacı Durağı ve Kadoil Afet Yönetimi gibi farklı ihtiyaçlara yönelik PHP/SQL tabanlı dinamik web uygulamaları.",
      en: "PHP/SQL-based dynamic web applications for different use cases, including Kadomatik, Taşımacı Durağı, and Kadoil Disaster Management.",
    },
    details: {
      tr: "Bu projelerde PHP backend yapıları, MySQL veritabanı tasarımları, admin panelleri, dinamik içerik yönetimi, kullanıcı akışları ve responsive arayüzler geliştirildi. Her proje farklı bir operasyonel ihtiyaca cevap verecek şekilde ele alındı; veri yönetimi, panel kullanımı, içerik güncelleme ve kullanıcı tarafı deneyim birlikte kurgulandı.",
      en: "These projects involved PHP backend structures, MySQL database design, admin panels, dynamic content management, user flows, and responsive interfaces. Each project was approached according to a different operational need, combining data management, panel usage, content updates, and user experience.",
    },
    technologies: [
      "PHP",
      "MySQL",
      "Admin Panel",
      "Bootstrap",
      "HTML",
      "CSS",
      "JavaScript",
      "Responsive UI",
    ],
    tags: ["Web", "Admin", "SQL", "PHP"],
  },
  {
    title: "Dynamic E-Commerce Website",
    category: {
      tr: "E-Commerce System",
      en: "E-Commerce System",
    },
    summary: {
      tr: "PHP ve MySQL ile ürün listeleme, üyelik, sepet, checkout, sipariş yönetimi ve admin paneli içeren dinamik e-ticaret sistemi.",
      en: "A dynamic e-commerce system built with PHP and MySQL, including product listings, user accounts, cart, checkout, order management, and admin panel.",
    },
    details: {
      tr: "Ürün, kategori, stok, sipariş, kullanıcı kayıt/giriş, profil, sepet ve checkout akışlarını içeren dinamik bir e-ticaret sistemi geliştirildi. Projede hem kullanıcı tarafı satın alma deneyimi hem de yönetici tarafı ürün/sipariş kontrolü kurgulandı. Bu yapı, daha sonra AI destekli ürün öneri sistemleri ve kişiselleştirilmiş alışveriş deneyimleri için temel oluşturabilecek şekilde ele alındı.",
      en: "A dynamic e-commerce system was developed with product, category, stock, order, user registration/login, profile, cart, and checkout flows. The project included both the user-side purchase experience and the admin-side product/order management. The structure was also approached as a foundation for AI-powered product recommendation systems and personalized shopping experiences.",
    },
    technologies: [
      "PHP",
      "MySQL",
      "Authentication",
      "Cart",
      "Checkout",
      "Admin Panel",
      "Bootstrap",
      "JavaScript",
    ],
    tags: ["E-Commerce", "PHP", "MySQL", "Admin"],
  },
  {
    title: "Basic Vulnerability Scanner",
    category: {
      tr: "Security Tooling",
      en: "Security Tooling",
    },
    summary: {
      tr: "Python ile açık port, zayıf SSL yapılandırması ve temel web güvenlik kontrolleri yapan güvenlik analiz aracı.",
      en: "A Python-based security analysis tool for checking open ports, weak SSL configurations, and basic web security issues.",
    },
    details: {
      tr: "socket, requests ve ssl kütüphaneleriyle temel güvenlik kontrolleri, loglama ve basit raporlama özellikleri geliştirildi. Proje; backend güvenliği, ağ farkındalığı, HTTP cevap analizi ve temel güvenlik otomasyonu üzerine pratik deneyim kazandıran bir araç olarak ele alındı.",
      en: "Basic security checks, logging, and simple reporting features were developed using socket, requests, and ssl libraries. The project was approached as a practical tool for backend security, network awareness, HTTP response analysis, and basic security automation.",
    },
    technologies: [
      "Python",
      "Socket",
      "Requests",
      "SSL",
      "Security Analysis",
      "Reporting",
    ],
    tags: ["Security", "Python", "Scanner"],
  },
  {
    title: "SQL Injection Test Tool",
    category: {
      tr: "Security Testing",
      en: "Security Testing",
    },
    summary: {
      tr: "Payload motoru, response analizi ve CLI arayüzüyle SQL injection testleri yapan hafif güvenlik test aracı.",
      en: "A lightweight security testing tool for SQL injection checks, including a payload engine, response analysis, and CLI interface.",
    },
    details: {
      tr: "requests, re ve urllib ile form alanlarına ve URL parametrelerine test payload’ları gönderme, SQL hata desenlerini analiz etme ve sonuçları raporlama akışları geliştirildi. Proje, web uygulamalarında güvenlik farkındalığı, input validation ve backend tarafı koruma prensiplerini daha iyi anlamak için geliştirildi.",
      en: "Payload submission to form fields and URL parameters, SQL error pattern analysis, and reporting workflows were developed using requests, re, and urllib. The project was built to better understand security awareness, input validation, and backend protection principles in web applications.",
    },
    technologies: [
      "Python",
      "CLI",
      "Payload Engine",
      "Response Analysis",
      "Regex",
      "Security Testing",
    ],
    tags: ["Security", "CLI", "Testing"],
  },
];