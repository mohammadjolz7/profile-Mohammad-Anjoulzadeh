import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";
import { getPost, getPostSlugs } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { requireLocale, meta } from "@/lib/page";
import { href } from "@/lib/paths";
import { PostCover } from "@/components/sections/PostCard";
import { ArrowIcon } from "@/components/ui/Icons";
import ContactBand from "@/components/sections/ContactBand";

export const generateStaticParams = () => locales.flatMap((locale) => getPostSlugs().map((slug) => ({ locale, slug })));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const post = getPost(locale, params.slug);
  if (!post) return {};
  return meta(locale, `/blog/${post.slug}`, post.title, post.excerpt);
}

export default function PostPage({ params }: { params: { locale: string; slug: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const post = getPost(locale, params.slug);
  if (!post) notFound();

  return (
    <>
      <div className="mx-auto max-w-3xl px-6 pt-10">
        <Link href={href(locale, "/blog")} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
          <span className="rotate-180"><ArrowIcon size={14} /></span>
          {dict.common.backBlog}
        </Link>
      </div>

      <article className="mx-auto max-w-3xl px-6 pb-12 pt-6">
        <div className="mb-8 overflow-hidden rounded-3xl border border-line">
          <PostCover kind={post.cover} height={200} />
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-2.5 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{post.minutes} {dict.common.minRead}</span>
          {post.tags.map((t) => (
            <span key={t} className="rounded-full border border-line bg-panel px-3 py-1 text-xs text-soft">{t}</span>
          ))}
        </div>
        <h1 className="mb-8 font-display text-[clamp(30px,5vw,46px)] font-bold leading-tight tracking-tight">{post.title}</h1>
        <div className="prose-post" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>

      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
