import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { getPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { requireLocale, meta } from "@/lib/page";
import PageHeading from "@/components/ui/PageHeading";
import PostCard from "@/components/sections/PostCard";
import ContactBand from "@/components/sections/ContactBand";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/blog", d.blog.title, d.blog.sub);
}

export default function BlogPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const posts = getPosts(locale);
  return (
    <>
      <PageHeading title={dict.blog.title} sub={dict.blog.sub} />
      <section className="mx-auto max-w-site px-6 py-4">
        {posts.length === 0 ? (
          <p className="text-muted">{dict.blog.empty}</p>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
            {posts.map((p) => (
              <div key={p.slug} className="flex flex-col gap-3">
                <PostCard post={p} locale={locale} dateLabel={formatDate(p.date, locale)} minLabel={dict.common.minRead} />
                <p className="px-1 text-sm text-muted">{p.excerpt}</p>
              </div>
            ))}
          </div>
        )}
      </section>
      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
