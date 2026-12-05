import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { getPostSlugs, projects } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/skills", "/projects", "/blog", "/news", "/gallery", "/contact"];
  paths.push(...projects.map((p) => `/projects/${p.slug}`), ...getPostSlugs().map((s) => `/blog/${s}`));
  return paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${siteUrl}/${l}${p}`,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(locales.map((x) => [x, `${siteUrl}/${x}${p}`])) },
    })),
  );
}
