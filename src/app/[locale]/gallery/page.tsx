import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { gallery } from "@/lib/content";
import { requireLocale, meta } from "@/lib/page";
import PageHeading from "@/components/ui/PageHeading";
import GalleryGrid from "@/components/pages/GalleryGrid";
import ContactBand from "@/components/sections/ContactBand";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/gallery", d.gallery.title, d.gallery.sub);
}

export default function GalleryPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeading title={dict.gallery.title} sub={dict.gallery.sub} />
      <section className="mx-auto max-w-site px-6 py-4">
        <GalleryGrid items={gallery.map((g) => ({ id: g.id, src: g.src, title: g.title[locale] }))} dict={dict.gallery} />
      </section>
      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
