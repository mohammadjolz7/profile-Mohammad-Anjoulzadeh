import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site } from "@content/site";
import { buildMetadata } from "./seo";

export function requireLocale(value: string): Locale {
  if (!isLocale(value)) notFound();
  return value;
}

export function meta(locale: Locale, path: string, title: string, description?: string) {
  const dict = getDictionary(locale);
  return buildMetadata({
    locale,
    path,
    title,
    description: description ?? dict.meta.description,
    siteName: site.name[locale],
  });
}
