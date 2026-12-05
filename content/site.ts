import type { L } from "@/i18n/config";

/**
 * Everything personal lives here or in the JSON files next to this one.
 * Search the project for "[" and "example.com" to find the placeholders you still need to replace.
 */
export const site = {
  name: { en: "Mohammad Anjoulzadeh", fa: "محمد انجول زاده" } as L,
  initials: "MZ",
  role: { en: "Web Developer & UI/UX Designer", fa: "توسعه‌دهنده وب و طراح UI/UX" } as L,
  location: { en: "Iran", fa: "ایران" } as L,
  email: "anjwlzahmm@gmail.com",
  resume: "/resume/Mohammad-Anjoulzadeh-Resume.pdf",
  socials: {
    github: "https://github.com/mohammadjolz7",
    linkedin: "https://www.linkedin.com/in/%D9%85%D8%AD%D9%85%D8%AF-%D8%A7%D9%86%D8%AC%D9%88%D9%84-%D8%B2%D8%A7%D8%AF%D9%87-246353232/",
    telegram: "https://t.me/Mohammad_ajz",
    youtube: "https://www.youtube.com/@Mohammad-dev7",
    x: "https://x.com/your-username",
  },

  /** Followers shown before anyone clicks Follow on the site. Real follows are added on top. */
  followersBase: 110,

  /**
   * Numbers in the "About" cards. Set a value to null to count it from content/projects.json instead.
   */
  stats: { finished: 5 as number | null, inProgress: 3 as number | null },

  collaborators: [
    { name: { en: "Sara Ahmadi", fa: "سارا احمدی" } as L, initial: { en: "S", fa: "س" } as L },
    { name: { en: "Reza Karimi", fa: "رضا کریمی" } as L, initial: { en: "R", fa: "ر" } as L },
    { name: { en: "Niloofar Rahimi", fa: "نیلوفر رحیمی" } as L, initial: { en: "N", fa: "ن" } as L },
  ],

  journey: [
    {
      year: "[Year]",
      title: { en: "[First milestone]", fa: "[اولین نقطه‌عطف]" } as L,
      text: {
        en: "[One or two sentences about where you started: a first job, a course, a first project.]",
        fa: "[یکی دو جمله درباره‌ی شروع مسیر: اولین کار، دوره یا پروژه.]",
      } as L,
    },
    {
      year: "[Year]",
      title: { en: "[Second milestone]", fa: "[دومین نقطه‌عطف]" } as L,
      text: {
        en: "[What you learned or built next, and what changed for you.]",
        fa: "[بعدش چه یاد گرفتی یا ساختی و چه چیزی عوض شد.]",
      } as L,
    },
    {
      year: "[Year]",
      title: { en: "[Where you are now]", fa: "[الان کجایی]" } as L,
      text: {
        en: "[What you are working on today and what you want to do next.]",
        fa: "[این روزها روی چی کار می‌کنی و قدم بعدی چیه.]",
      } as L,
    },
  ],

  skills: [
    { name: "UI/UX design", group: "design", level: 100 },
    { name: "Tailwind CSS", group: "frontend", level: 90 },
    { name: "React", group: "frontend", level: 90 },
    { name: "JavaScript", group: "frontend", level: 90 },
    { name: "Next.js", group: "frontend", level: 68 },
    { name: "TypeScript", group: "frontend", level: 75 },
    { name: "React Native", group: "mobile", level: 90 },
    { name: "Node.js", group: "backend", level: 68 },
    { name: "PostgreSQL", group: "backend", level: 60 },
    { name: "Python", group: "backend", level: 90 },
  ] as { name: string; group: "design" | "frontend" | "mobile" | "backend"; level: number }[],

  tools: ["Git", "Figma", "REST APIs", "Blockchain basics", "Docker", "Linux"],
};

export type Site = typeof site;
