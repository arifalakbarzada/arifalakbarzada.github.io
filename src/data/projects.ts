import type { Text } from "./i18n";

export type Project = {
  slug: string;
  name: string;
  tagline: Text;
  summary: Text;
  role: Text;
  period: Text;
  status: Text;
  statusTone: "live" | "progress";
  scopeNote?: Text;
  links: { label: Text; href: string; kind: "live" | "code" }[];
  stack: string[];
  cardStack: string[];
  overview: Text[];
  architecture: { label: string; detail: Text }[][];
  highlights: Text[];
  challenges: { title: Text; problem: Text; solution: Text }[];
  experience: Text[];
};

const code: Text = { az: "Kod", en: "Source" };

export const projects: Project[] = [
  {
    slug: "magistrol",
    name: "Magistr OL",
    tagline: {
      az: "Magistratura imtahanlarına hazırlıq platforması: veb, backend və mobil tətbiq",
      en: "Exam-preparation platform for master's entrance exams: web, backend and mobile app",
    },
    summary: {
      az: "Tələbələr üçün video dərslər, onlayn imtahanlar, nəticələr və sosial bölmə; müəllim, menecer və admin üçün idarəetmə panelləri. Android və iOS tətbiqi eyni API ilə işləyir.",
      en: "Video lessons, online exams, results and a social space for students, plus management panels for teachers, managers and admins. The Android and iOS app runs on the same API.",
    },
    role: { az: "Full-stack və mobil developer", en: "Full-stack & mobile developer" },
    period: { az: "Sentyabr – 20 noyabr 2026", en: "Sep – 20 Nov 2026" },
    status: { az: "Production", en: "In production" },
    statusTone: "live",
    scopeNote: {
      az: "Magistr OL platformasını (veb, backend və mobil tətbiq) 20 noyabr 2026-ya qədər mən hazırlamışam (veb buraxılışı 03f829a, mobil v1.6.23). Bu tarixdən sonra canlı sayt və ya tətbiqdə edilən dəyişikliklər başqaları tərəfindən edilib və mənim işim deyil. Ona görə canlı məhsul burada təsvir olunandan fərqlənə bilər.",
      en: "I designed and developed the Magistr OL platform (web, backend and mobile app) up to 20 November 2026 (web release 03f829a, mobile v1.6.23). Changes made to the live site or app after that date were made by others and are not my work. The live product may therefore differ from what is described here.",
    },
    links: [
      { label: { az: "Veb kodu", en: "Web source" }, href: "https://github.com/arifalakbarzada/magistrol-platform-showcase", kind: "code" },
      { label: { az: "Mobil kodu", en: "Mobile source" }, href: "https://github.com/arifalakbarzada/magistrol-mobile-showcase", kind: "code" },
    ],
    stack: [
      "React", "Vite", "Tailwind CSS", "TipTap", "GSAP",
      "Node.js", "Express", "MongoDB", "JWT",
      "Expo", "React Native", "TypeScript",
      "nginx", "PM2", "Cloudflare R2",
    ],
    cardStack: ["React", "Express", "MongoDB", "Expo"],
    overview: [
      {
        az: "Magistr OL Azərbaycanda magistratura qəbul imtahanlarına hazırlaşan tələbələr üçün platformadır. İctimai sayt, tələbə kabineti, müəllim/menecer/admin panelləri və Android/iOS tətbiqi bir backend üzərində işləyir.",
        en: "Magistr OL is a platform for students preparing for master's entrance exams in Azerbaijan. A public website, a student area, teacher/manager/admin panels and an Android/iOS app all run on one backend.",
      },
      {
        az: "Layihədə backend API-ni, veb interfeysi, mobil tətbiqi, server konfiqurasiyasını və buraxılış prosesini hazırlamışam.",
        en: "I built the backend API, the web app, the mobile app, the server configuration and the release process.",
      },
    ],
    architecture: [
      [
        { label: "Mobile app", detail: { az: "Expo · React Native", en: "Expo · React Native" } },
        { label: "Web app", detail: { az: "React · Vite, prerender", en: "React · Vite, prerendered" } },
      ],
      [{ label: "nginx", detail: { az: "HTTPS, keş, CSP", en: "HTTPS, caching, CSP" } }],
      [{ label: "Express API", detail: { az: "Node.js · PM2", en: "Node.js · PM2" } }],
      [
        { label: "MongoDB", detail: { az: "replica set", en: "replica set" } },
        { label: "Cloudflare R2", detail: { az: "video və media", en: "video & media" } },
        { label: "Optical", detail: { az: "PHP/MySQL, yalnız oxuma", en: "PHP/MySQL, read-only" } },
      ],
    ],
    highlights: [
      { az: "Video dərslər, onlayn imtahanlar (dinləmə bölməsi ilə), sual bankından quizlər, XP və reytinq", en: "Video lessons, online exams with listening sections, question-bank quizzes, XP and leaderboards" },
      { az: "Email, Google və Apple ilə giriş; admin girişində email kodu", en: "Email, Google and Apple sign-in; email one-time code for admin sign-in" },
      { az: "Sosial bölmə: lent, story-lər, şərhlər, moderasiya və bloklama", en: "Social space: feed, stories, comments, moderation and blocking" },
      { az: "Mövsümlər, qruplar, müəllimlərin Excel-dən idxalı, müraciətlər və elanlar", en: "Seasons, groups, teacher import from Excel, leads and announcements" },
      { az: "SEO üçün əvvəlcədən render olunmuş səhifələr, sitemap və real 404", en: "Prerendered pages, sitemap and real 404s for SEO" },
      { az: "Təxminən 200 avtomatlaşdırılmış test faylı və production yoxlaması", en: "About 200 automated test files and a production readiness check" },
    ],
    challenges: [
      {
        title: { az: "Hesabın paylaşılmasının qarşısını almaq", en: "Stopping account sharing" },
        problem: { az: "Ödənişli məzmuna bir hesabla bir neçə nəfər daxil ola bilərdi.", en: "Several people could use one paid account." },
        solution: { az: "Hər cihaz SecureStore-da Ed25519 açar cütü yaradır və giriş zamanı serverin göndərdiyi challenge-i imzalayır. Sessiya bu cihaza bağlanır, tətbiqin yenidən quraşdırılması isə limitlə tanınır.", en: "Each device creates an Ed25519 key pair in SecureStore and signs a server challenge at sign-in. The session is bound to that device; reinstalls are recognised with limits." },
      },
      {
        title: { az: "Videoların qorunması", en: "Protecting video lessons" },
        problem: { az: "Dərs videoları yüklənib başqa yerdə paylaşıla bilərdi.", en: "Lesson videos could be downloaded and shared elsewhere." },
        solution: { az: "Videolar yalnız mobil tətbiqdə oynayır. Oflayn yükləmələr şifrələnir və xüsusi native modul vasitəsilə yalnız tətbiqin içində açılır.", en: "Videos play only in the mobile app. Offline downloads are encrypted and opened only inside the app through a custom native module." },
      },
      {
        title: { az: "Kağız imtahan nəticələrinin inteqrasiyası", en: "Integrating paper exam results" },
        problem: { az: "Əyani imtahanların nəticələri ayrıca PHP/MySQL sistemində idi və o sistemi dəyişmək olmazdı.", en: "Paper exam results lived in a separate PHP/MySQL system that could not be changed." },
        solution: { az: "Yalnız SELECT icazəsi olan istifadəçi ilə işləyən körpü yazdım. Nəticələr hər 10 dəqiqədən bir sinxronlaşır və tələbələrlə şəxsiyyət vəsiqəsinin seriyası və ad yoxlaması ilə uyğunlaşdırılır.", en: "I wrote a bridge that uses a SELECT-only database user. Results sync every 10 minutes and are matched to students by ID card serial and a name check." },
      },
      {
        title: { az: "Təhlükəsiz buraxılışlar", en: "Safe releases" },
        problem: { az: "Serverə səhv fayl getsə, canlı sayt dayana bilərdi.", en: "A wrong file on the server could take the live site down." },
        solution: { az: "Hash ilə yoxlanılan patch deploy sistemi qurdum: serverdəki fayl gözlənilən versiya deyilsə, deploy dayanır. nginx dəyişiklikləri canlı yoxlanılır və xəta olsa avtomatik geri qaytarılır.", en: "I built hash-verified patch deployments: if a file on the server is not the expected version, the deploy stops. nginx changes are checked live and rolled back automatically on failure." },
      },
      {
        title: { az: "Android build limitləri", en: "Android build limits" },
        problem: { az: "EAS bulud build limiti bitdi, yeni versiyalar buraxmaq olmurdu.", en: "The EAS cloud build quota ran out and new versions could not be released." },
        solution: { az: "WSL-də lokal build (eas build --local) qurdum və build parametrlərini dəyişərək təxminən 100 MB olan APK ölçüsünü azaltdım.", en: "I set up local builds in WSL (eas build --local) and tuned the build settings to shrink an APK that had grown to about 100 MB." },
      },
    ],
    experience: [
      { az: "Backend API, veb tətbiq və Android/iOS tətbiqi hazırladım", en: "Built the backend API, web app and Android/iOS app" },
      { az: "Linux VPS-də nginx və PM2 ilə deploy, avtomatik geri qaytarma ilə buraxılış prosesi qurdum", en: "Deployed on a Linux VPS with nginx and PM2; built a release process with automatic rollback" },
      { az: "Cihaza bağlı sessiyalar, admin 2FA və qorunan video oynatma tətbiq etdim", en: "Implemented device-bound sessions, admin 2FA and protected video playback" },
    ],
  },
  {
    slug: "elielekberzade",
    name: "elielekberzade.az",
    tagline: {
      az: "Məntiq müəllimi üçün onlayn təhsil platforması",
      en: "Online learning platform for a logic teacher",
    },
    summary: {
      az: "Tələbələr vaxtlı onlayn imtahanlar verir, video dərslərə baxır və PDF kitabları oxuyur. Müəllim bütün məzmunu admin panelindən idarə edir.",
      en: "Students take timed online exams, watch video lessons and read PDF books. The teacher manages all content from an admin panel.",
    },
    role: { az: "Full-stack developer (tək, sıfırdan)", en: "Full-stack developer (solo, from scratch)" },
    period: { az: "Sentyabr 2026 – indiyədək", en: "Sep 2026 – present" },
    status: { az: "İnkişafdadır", en: "In development" },
    statusTone: "progress",
    links: [
      { label: { az: "Canlı sayt", en: "Live site" }, href: "https://www.elielekberzade.az", kind: "live" },
      { label: code, href: "https://github.com/arifalakbarzada/elielekberzade-platform", kind: "code" },
    ],
    stack: [
      "React 19", "Vite", "Tailwind CSS 4", "Redux Toolkit", "React Router", "Chart.js", "dnd-kit", "react-pdf",
      "Node.js", "Express 5", "MongoDB", "JWT", "Cloudflare R2", "Hetzner", "nginx",
    ],
    cardStack: ["React 19", "Redux", "Express 5", "MongoDB"],
    overview: [
      {
        az: "elielekberzade.az məntiq müəllimi Əli Ələkbərzadənin tələbələri üçün platformadır: imtahanlar, video dərslər, PDF kitablar və reytinq bir yerdədir.",
        en: "elielekberzade.az is a platform for the students of logic teacher Əli Ələkbərzadə: exams, video lessons, PDF books and a leaderboard in one place.",
      },
      {
        az: "Layihəni sıfırdan tək qurmuşam: interfeys, API, verilənlər bazası, fayl saxlanması və deploy. Platforma istifadədədir və mən onu inkişaf etdirməyə davam edirəm.",
        en: "I built it from scratch on my own: UI, API, database, file storage and deployment. The platform is live and I keep developing it.",
      },
    ],
    architecture: [
      [{ label: "React SPA", detail: { az: "Vite · Redux · nginx", en: "Vite · Redux · nginx" } }],
      [{ label: "Express API", detail: { az: "Node.js · PM2 · Hetzner", en: "Node.js · PM2 · Hetzner" } }],
      [
        { label: "MongoDB", detail: { az: "Mongoose", en: "Mongoose" } },
        { label: "Cloudflare R2", detail: { az: "imzalı linklər", en: "signed URLs" } },
        { label: "Email", detail: { az: "təsdiq və bərpa", en: "verification & reset" } },
      ],
    ],
    highlights: [
      { az: "Email təsdiqi ilə qeydiyyat, parol bərpası, profil", en: "Sign-up with email verification, password reset, profile" },
      { az: "Vaxtlı onlayn imtahanlar, avtomatik qiymətləndirmə, nəticələr və cavabların izahı", en: "Timed online exams, automatic scoring, results and answer review" },
      { az: "Video dərslər (bəyənmə və şərhlər), brauzerdə PDF oxuyucu", en: "Video lessons with likes and comments, in-browser PDF reader" },
      { az: "Liderlər cədvəli və istifadəçi aktivliyinin izlənməsi", en: "Leaderboard and activity tracking" },
      { az: "Admin: imtahan qurucusu, sual bankı, video və PDF-lərin sürüklə-burax ilə sıralanması", en: "Admin: exam builder, question bank, drag-and-drop ordering of videos and PDFs" },
      { az: "Admin paneli üçün qrafikli statistika", en: "Admin dashboard with charts and engagement metrics" },
    ],
    challenges: [
      {
        title: { az: "İmtahan vaxtının etibarlılığı", en: "Reliable exam timing" },
        problem: { az: "Brauzerdəki taymer dəyişdirilə və ya səhifə yenilənərək sıfırlana bilər.", en: "A browser timer can be changed or reset by reloading the page." },
        solution: { az: "İmtahan sessiyası serverdə bitmə vaxtı ilə yaradılır. Vaxt və cavablar serverdə yoxlanılır, səhifə yenilənsə də sessiya davam edir.", en: "Exam sessions are created on the server with an expiry time. Time and answers are checked on the server, and a session survives a page reload." },
      },
      {
        title: { az: "Ödənişli faylların qorunması", en: "Protecting paid files" },
        problem: { az: "PDF və videolara birbaşa link paylaşıla bilərdi.", en: "Direct links to PDFs and videos could be shared." },
        solution: { az: "Fayllar Cloudflare R2-də gizli saxlanılır və yalnız giriş etmiş istifadəçiyə 1 saatlıq imzalı link verilir.", en: "Files are stored privately in Cloudflare R2, and only signed-in users get a signed link that expires after one hour." },
      },
      {
        title: { az: "Cavab açarı dəyişəndə nəticələr", en: "Results when an answer key changes" },
        problem: { az: "Müəllim sualı düzəldəndə köhnə nəticələr səhv qalırdı.", en: "When the teacher corrected a question, old results stayed wrong." },
        solution: { az: "Bütün nəticələri yeni açara görə yenidən hesablayan alət əlavə etdim.", en: "I added a tool that recalculates all results against the updated key." },
      },
      {
        title: { az: "Girişə qarşı hücumlar", en: "Brute-force sign-in attempts" },
        problem: { az: "Parol təxmin etmək üçün çoxlu sorğu göndərilə bilərdi.", en: "Attackers could send many requests to guess passwords." },
        solution: { az: "Giriş, qeydiyyat və bərpa endpointlərinə verilənlər bazasında saxlanılan rate limit, rollara görə icazə middleware-i əlavə etdim.", en: "I added database-backed rate limiting to sign-in, sign-up and reset endpoints, plus role-based access middleware." },
      },
    ],
    experience: [
      { az: "Platformanı sıfırdan tək qurdum: React frontend, Express API, MongoDB", en: "Built the platform from scratch on my own: React frontend, Express API, MongoDB" },
      { az: "Vaxtlı imtahanlar, video dərslər, PDF kitabxana və admin panelini hazırladım", en: "Developed timed exams, video lessons, a PDF library and the admin panel" },
      { az: "Frontend və backend-i Hetzner VPS-də host edirəm (nginx, PM2, Let's Encrypt), DNS Cloudflare-dədir", en: "Self-host the frontend and backend on a Hetzner VPS (nginx, PM2, Let's Encrypt) with DNS on Cloudflare" },
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
