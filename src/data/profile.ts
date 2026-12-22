// Personal details: edit this file to update the whole site.
// Empty strings are hidden automatically (e.g. no LinkedIn button if linkedin is "").

export const profile = {
  name: "Arif Ələkbərzadə",
  initials: "AƏ",
  email: "yearif689@gmail.com",
  github: "https://github.com/arifalakbarzada",
  linkedin: "", // e.g. "https://www.linkedin.com/in/your-handle"
  location: { az: "", en: "" }, // e.g. { az: "Bakı, Azərbaycan", en: "Baku, Azerbaijan" }
  // Put CV files into /public and set the paths, e.g. "/cv-az.pdf". Empty = button hidden.
  cv: { az: "/cv-az.pdf", en: "/cv-en.pdf" },
};

export const skills = [
  {
    key: "frontend",
    items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Redux Toolkit", "React Router", "GSAP"],
  },
  {
    key: "backend",
    items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST API", "JWT / OAuth", "Nodemailer"],
  },
  {
    key: "mobile",
    items: ["React Native", "Expo", "Expo Router", "SecureStore", "EAS Build", "Expo native modules"],
  },
  {
    key: "devops",
    items: ["Linux VPS", "nginx", "PM2", "Let's Encrypt", "Cloudflare R2 / DNS", "Vercel", "Git / GitHub"],
  },
] as const;
