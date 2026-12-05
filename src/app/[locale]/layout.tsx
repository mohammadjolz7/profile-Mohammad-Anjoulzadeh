import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/vazirmatn";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "../globals.css";
import { dirOf, isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { site } from "@content/site";
import { buildMetadata } from "@/lib/seo";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Backdrop from "@/components/ui/Backdrop";
import EyeTracker from "@/components/ui/EyeTracker";

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = {
  themeColor: "#07061a",
  width: "device-width",
  initialScale: 1,
};

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  if (!isLocale(params.locale)) return {};
  const dict = getDictionary(params.locale);
  return {
    ...buildMetadata({
      locale: params.locale,
      description: dict.meta.description,
      siteName: site.name[params.locale],
    }),
    title: { default: site.name[params.locale], template: `%s | ${site.name[params.locale]}` },
    icons: { icon: "/icon.svg" },
  };
}

// Runs before first paint: restores the saved theme and enables the scroll-reveal styles.
const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.dataset.theme=t;}catch(e){}})();`;

export default function LocaleLayout({ children, params }: { children: ReactNode; params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const dict = getDictionary(locale);
  const fullName = site.name[locale];
  const parts = fullName.split(" ");
  const shortName: [string, string] = [parts[0], parts.slice(1).join(" ")];

  return (
    <html lang={locale} dir={dirOf(locale)} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          {dict.nav.skip}
        </a>
        <Backdrop />
        <EyeTracker />
        <Header locale={locale} dict={dict.nav} name={fullName} initials={site.initials} shortName={shortName} />
        <main id="content">{children}</main>
        <Footer locale={locale} dict={dict} name={fullName} initials={site.initials} />
      </body>
    </html>
  );
}
