import type { Metadata } from "next";
import type { Locale } from "@/i18n/config";
import { locales } from "@/i18n/config";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://profile-mohammad-anjoulzadeh.vercel.app"
).replace(/\/$/, "");

/** Build page metadata with canonical + hreflang links. `path` is the part after /{locale}, e.g. "/blog". */
export function buildMetadata(opts: {
  locale: Locale;
  path?: string;
  title?: string;
  description: string;
  siteName: string;
}): Metadata {
  const p = opts.path ?? "";
  const languages = Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}${p}`]));
  const full = opts.title ? `${opts.title} | ${opts.siteName}` : opts.siteName;
  return {
    metadataBase: new URL(siteUrl),
    title: full,
    description: opts.description,
    alternates: { canonical: `${siteUrl}/${opts.locale}${p}`, languages },
    openGraph: {
      title: full,
      description: opts.description,
      url: `${siteUrl}/${opts.locale}${p}`,
      siteName: opts.siteName,
      locale: opts.locale === "fa" ? "fa_IR" : "en_US",
      type: "website",
      images: [{ url: `${siteUrl}/images/portrait.jpg` }],
    },
    twitter: { card: "summary_large_image", title: full, description: opts.description },
  };
}
