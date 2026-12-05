import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { projectStats } from "@/lib/content";
import { requireLocale, meta } from "@/lib/page";
import { panel } from "@/lib/ui";
import { site } from "@content/site";
import { followerCount } from "@/lib/store";
import PageHeading from "@/components/ui/PageHeading";
import Portrait from "@/components/sections/Portrait";
import StatsGrid from "@/components/sections/StatsGrid";
import ContactBand from "@/components/sections/ContactBand";
import Reveal from "@/components/ui/Reveal";

export const dynamic = "force-dynamic";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/about", d.about.title, d.about.pageSub);
}

export default async function AboutPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const stats = projectStats();
  const followers = await followerCount();
  const icons = ["✎", "</>", "➚"];

  return (
    <>
      <PageHeading title={dict.about.title} sub={dict.about.pageSub} />

      <section className="mx-auto max-w-site px-6 py-4">
        <div className={`${panel} flex flex-wrap items-center gap-11 bg-gradient-to-br from-surface to-panel p-9`}>
          <div className="flex min-w-0 flex-[0_1_420px] justify-center">
            <Portrait alt={site.name[locale]} />
          </div>
          <div className="flex min-w-0 flex-[1_1_360px] flex-col items-start gap-[18px]">
            <p className="max-w-[520px] text-lg text-soft">{dict.about.p1}</p>
            <p className="max-w-[520px] text-lg text-soft">{dict.about.p2}</p>
            <StatsGrid
              locale={locale}
              followers={followers}
              finished={stats.finished}
              inProgress={stats.inProgress}
              people={site.collaborators.map((c) => ({ name: c.name[locale], initial: c.initial[locale] }))}
              labels={{ ...dict.stats, follow: dict.common.follow, following: dict.common.following, live: dict.common.live }}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-site px-6 py-8">
        <h2 className="mb-5 font-display text-[30px] font-bold tracking-tight">{dict.about.whatTitle}</h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
          {dict.about.what.map((w, i) => (
            <Reveal key={w.t} delay={i * 0.1}>
              <div className="card-hover h-full rounded-[20px] border border-line bg-surface p-6">
                <span dir="ltr" className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-[#22d3ee] font-mono text-lg font-bold text-white">
                  {icons[i]}
                </span>
                <h3 className="mb-2 font-display text-xl font-bold">{w.t}</h3>
                <p className="text-soft">{w.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-site px-6 py-8">
        <h2 className="mb-6 font-display text-[30px] font-bold tracking-tight">{dict.about.journeyTitle}</h2>
        <ol className="relative flex max-w-3xl flex-col gap-8 ps-8">
          <span className="absolute bottom-2 start-[9px] top-2 w-0.5 bg-gradient-to-b from-[#22d3ee] via-brand to-transparent" aria-hidden="true" />
          {site.journey.map((j, i) => (
            <li key={i} className="relative flex flex-col gap-1.5">
              <span className={`absolute -start-8 top-1.5 h-[18px] w-[18px] rounded-full ${i === 0 ? "bg-[#22d3ee] shadow-[0_0_18px_#22d3ee]" : "bg-brand"}`} aria-hidden="true" />
              <span className="text-xs uppercase tracking-widest text-cyan">{j.year}</span>
              <h3 className="font-display text-xl font-semibold">{j.title[locale]}</h3>
              <p className="text-soft">{j.text[locale]}</p>
            </li>
          ))}
        </ol>
      </section>

      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
