import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { locales } from "@/i18n/config";
import { getProject, projects } from "@/lib/content";
import { requireLocale, meta } from "@/lib/page";
import { href } from "@/lib/paths";
import { btnOutline, btnPrimary } from "@/lib/ui";
import ProjectCard, { Mascot } from "@/components/sections/ProjectCard";
import { ArrowIcon } from "@/components/ui/Icons";

export const generateStaticParams = () => locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string; slug: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const p = getProject(params.slug);
  if (!p) return {};
  return meta(locale, `/projects/${p.slug}`, p.title[locale], p.tagline[locale]);
}

const bg = {
  plant: "linear-gradient(160deg,#134e4a,#0b3b2e 60%,#07061a)",
  calendar: "linear-gradient(160deg,#3b1d78,#1a1450 60%,#07061a)",
  browser: "linear-gradient(160deg,#0e3a6e,#1a1450 60%,#07061a)",
} as const;

export default function ProjectPage({ params }: { params: { locale: string; slug: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const p = getProject(params.slug);
  if (!p) notFound();
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);
  const finished = p.status === "finished";

  return (
    <>
      <div className="mx-auto max-w-site px-6 pt-10">
        <Link href={href(locale, "/projects")} className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-fg">
          <span className="rotate-180"><ArrowIcon size={14} /></span>
          {dict.common.backProjects}
        </Link>
      </div>

      <article className="mx-auto flex max-w-site flex-wrap items-stretch gap-8 px-6 py-8">
        <div dir="ltr" className="flex min-h-[280px] min-w-0 flex-[1_1_360px] items-center justify-center overflow-hidden rounded-[28px] border border-line" style={{ background: bg[p.mascot] }}>
          <Mascot kind={p.mascot} size={210} />
        </div>

        <div className="flex min-w-0 flex-[1.2_1_420px] flex-col items-start gap-5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="rounded-full border border-line bg-panel px-3 py-1.5 text-soft">{dict.projects[p.type]}</span>
            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 ${finished ? "bg-mint/15 text-mint" : "bg-[#e879f9]/15 text-[#f0abfc]"}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${finished ? "bg-mint" : "pulse bg-[#e879f9]"}`} />
              {finished ? dict.projects.finished : dict.projects.inProgress}
            </span>
            <span className="text-muted">{p.year}</span>
          </div>
          <h1 className="font-display text-[clamp(34px,5vw,52px)] font-bold leading-tight tracking-tight">{p.title[locale]}</h1>
          <p className="text-xl text-soft">{p.tagline[locale]}</p>

          <div>
            <h2 className="mb-2 font-display text-lg font-bold">{dict.projects.overview}</h2>
            <p className="max-w-2xl leading-relaxed text-soft">{p.description[locale]}</p>
          </div>

          <div>
            <h2 className="mb-2.5 font-display text-lg font-bold">{dict.projects.stack}</h2>
            <div className="flex flex-wrap gap-2.5" dir="ltr">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-line bg-bg/60 px-4 py-2 text-sm text-soft">{s}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3.5">
            {p.links.live && (
              <a href={p.links.live} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
                {dict.projects.live} <ArrowIcon />
              </a>
            )}
            {p.links.source && (
              <a href={p.links.source} target="_blank" rel="noopener noreferrer" className={btnOutline}>
                {dict.projects.source}
              </a>
            )}
            {!p.links.live && !p.links.source && <p className="text-sm text-muted">{dict.projects.noLinks}</p>}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="mx-auto max-w-site px-6 pb-16 pt-4">
          <h2 className="mb-5 font-display text-[26px] font-bold tracking-tight">{dict.projects.more}</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
            {others.map((o) => (
              <ProjectCard key={o.slug} project={o} locale={locale} dict={dict.projects} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
