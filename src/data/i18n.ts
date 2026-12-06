export type Lang = "az" | "en";
export type Text = Record<Lang, string>;

export const langs: Lang[] = ["az", "en"];

export const t = {
  role: { az: "Full-stack Developer", en: "Full-stack Developer" },
  heroLead: {
    az: "Veb, backend və mobil tətbiqləri ideyadan canlı istifadəyə qədər qururam: verilənlər bazasından serverə, sayt interfeysindən App Store-a qədər.",
    en: "I build web, backend and mobile products from idea to production: from the database and the server to the web UI and the app stores.",
  },
  available: { az: "Yeni layihələrə açığam", en: "Open to new opportunities" },
  nowLabel: { az: "Hazırda", en: "Right now" },
  nowText: {
    az: "elielekberzade.az təhsil platformasını inkişaf etdirirəm",
    en: "Developing the elielekberzade.az learning platform",
  },
  downloadCv: { az: "CV-ni yüklə", en: "Download CV" },
  contactMe: { az: "Əlaqə saxla", en: "Get in touch" },
  nav: {
    projects: { az: "Layihələr", en: "Projects" },
    skills: { az: "Bacarıqlar", en: "Skills" },
    experience: { az: "Təcrübə", en: "Experience" },
    about: { az: "Haqqımda", en: "About" },
    contact: { az: "Əlaqə", en: "Contact" },
  },
  projectsTitle: { az: "Seçilmiş layihələr", en: "Selected projects" },
  projectsLead: {
    az: "Real istifadəçiləri olan, production-da işləyən iki məhsul.",
    en: "Two products running in production with real users.",
  },
  caseStudy: { az: "Ətraflı bax", en: "Read case study" },
  liveSite: { az: "Canlı sayt", en: "Live site" },
  sourceCode: { az: "Kod", en: "Source" },
  skillsTitle: { az: "Bacarıqlar", en: "Skills" },
  skillGroups: {
    frontend: { az: "Frontend", en: "Frontend" },
    backend: { az: "Backend", en: "Backend" },
    mobile: { az: "Mobil", en: "Mobile" },
    devops: { az: "Server və deploy", en: "Infrastructure" },
  },
  experienceTitle: { az: "Təcrübə", en: "Experience" },
  aboutTitle: { az: "Haqqımda", en: "About" },
  about: {
    az: [
      "Məhsulu bütövlükdə düşünməyi sevirəm: verilənlər modeli, API, interfeys, mobil tətbiq və server bir-biri ilə uyğun olmalıdır.",
      "İşimdə təhlükəsizliyə, testlərə və etibarlı buraxılışlara xüsusi diqqət ayırıram: cihaza bağlı sessiyalar, imzalı fayl linkləri, avtomatik geri qaytarılan deploylar.",
      "Ən çox istifadəçinin gündəlik işini sadələşdirən, real problemi həll edən məhsullar üzərində işləməkdən zövq alıram.",
    ],
    en: [
      "I like to think about a product as a whole: the data model, the API, the UI, the mobile app and the server all have to fit together.",
      "I care about security, tests and safe releases: device-bound sessions, signed file URLs, deployments that roll back on their own.",
      "I enjoy working on products that solve a real problem and make people's everyday work simpler.",
    ],
  },
  contactTitle: { az: "Gəlin birlikdə işləyək", en: "Let's work together" },
  contactLead: {
    az: "Yeni vakansiya, layihə və ya sual üçün yazın, tez cavab verirəm.",
    en: "Write to me about a role, a project or a question. I reply quickly.",
  },
  back: { az: "Bütün layihələr", en: "All projects" },
  role_: { az: "Rol", en: "Role" },
  period: { az: "Dövr", en: "Period" },
  status: { az: "Status", en: "Status" },
  stack: { az: "Texnologiyalar", en: "Stack" },
  overview: { az: "Ümumi baxış", en: "Overview" },
  architecture: { az: "Arxitektura", en: "Architecture" },
  challenges: { az: "Çətinliklər və həllər", en: "Challenges and solutions" },
  problem: { az: "Problem", en: "Problem" },
  solution: { az: "Həll", en: "Solution" },
  highlights: { az: "Əsas funksiyalar", en: "Key features" },
  footer: { az: "Astro ilə hazırlanıb.", en: "Built with Astro." },
  themeToggle: { az: "Rəng rejimini dəyiş", en: "Toggle colour theme" },
  langSwitch: { az: "English", en: "Azərbaycanca" },
};

/** URL prefix for a language: "" for az (default), "/en" for English. */
export const prefix = (lang: Lang) => (lang === "az" ? "" : "/en");
export const other = (lang: Lang): Lang => (lang === "az" ? "en" : "az");
