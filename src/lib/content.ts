import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { L, Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { site } from "@content/site";
import projectsJson from "@content/projects.json";
import newsJson from "@content/news.json";
import honorsJson from "@content/honors.json";
import galleryJson from "@content/gallery.json";

export type ProjectType = "game" | "web" | "mobile";
export type ProjectStatus = "finished" | "in-progress";
export type Mascot = "plant" | "calendar" | "browser";

export type Project = {
  slug: string;
  title: L;
  tagline: L;
  description: L;
  type: ProjectType;
  status: ProjectStatus;
  year: string;
  mascot: Mascot;
  stack: string[];
  links: { live: string; source: string };
};

export type NewsItem = { id: string; date: string; title: L; text: L };
export type Honor = { id: string; kind: "trophy" | "medal" | "star"; year: string; title: L; org: L };
export type GalleryItem = { id: string; src: string; title: L };

export const projects = projectsJson as Project[];
export const news = [...(newsJson as NewsItem[])].sort((a, b) => b.date.localeCompare(a.date));
export const honors = honorsJson as Honor[];
export const gallery = galleryJson as GalleryItem[];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export function projectStats() {
  const finished = projects.filter((p) => p.status === "finished").length;
  const inProgress = projects.filter((p) => p.status === "in-progress").length;
  return {
    finished: site.stats.finished ?? finished,
    inProgress: site.stats.inProgress ?? inProgress,
  };
}

/* ------------------------------ blog posts ------------------------------ */

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  cover: "network" | "code" | "bars";
  minutes: number;
};
export type Post = PostMeta & { html: string };

const postsDir = (locale: Locale) => path.join(process.cwd(), "content", "posts", locale);

function readPost(locale: Locale, slug: string): Post | null {
  const file = path.join(postsDir(locale), `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    excerpt: String(data.excerpt ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: (data.cover as PostMeta["cover"]) ?? "network",
    minutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false }) as string,
  };
}

export function getPostSlugs(): string[] {
  const dir = postsDir("en");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
}

export function getPosts(locale: Locale): PostMeta[] {
  return getPostSlugs()
    .map((slug) => readPost(locale, slug) ?? readPost("en", slug))
    .filter((p): p is Post => Boolean(p))
    .map(({ html: _html, ...meta }) => meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(locale: Locale, slug: string): Post | null {
  return readPost(locale, slug) ?? readPost("en", slug);
}

export const allLocales = locales;
