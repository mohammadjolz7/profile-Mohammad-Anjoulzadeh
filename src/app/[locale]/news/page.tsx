import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { getPosts, honors, news } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { requireLocale, meta } from "@/lib/page";
import PageHeading from "@/components/ui/PageHeading";
import NewsTabs from "@/components/sections/NewsTabs";
import ContactBand from "@/components/sections/ContactBand";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/news", d.news.pageTitle, d.news.pageSub);
}

export default function NewsPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeading title={dict.news.pageTitle} sub={dict.news.pageSub} />
      <section className="mx-auto max-w-site px-6 py-4">
        <div className="rounded-[28px] border border-line bg-panel p-9">
          <NewsTabs
            locale={locale}
            dict={dict.news}
            minLabel={dict.common.minRead}
            initial="news"
            news={news.map((n) => ({ id: n.id, dateLabel: formatDate(n.date, locale), title: n.title[locale], text: n.text[locale] }))}
            posts={getPosts(locale).map((post) => ({ post, dateLabel: formatDate(post.date, locale) }))}
            honors={honors.map((h) => ({ id: h.id, kind: h.kind, year: h.year, title: h.title[locale], org: h.org[locale] }))}
          />
        </div>
      </section>
      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
