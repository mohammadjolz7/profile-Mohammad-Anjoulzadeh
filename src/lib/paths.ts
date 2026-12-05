import type { Locale } from "@/i18n/config";

/** Build a locale-aware URL. path is "" or starts with "/". */
export const href = (locale: Locale, path = "") => `/${locale}${path}`;

export const navItems = [
  { key: "home", path: "" },
  { key: "about", path: "/about" },
  { key: "skills", path: "/skills" },
  { key: "projects", path: "/projects" },
  { key: "blog", path: "/blog" },
  { key: "gallery", path: "/gallery" },
  { key: "contact", path: "/contact" },
] as const;
