import Link from "next/link";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { formatDate } from "@/lib/format";
import { getPosts, projectStats, projects } from "@/lib/content";
import { requireLocale, meta } from "@/lib/page";
import { href } from "@/lib/paths";
import { btnSmall, panel } from "@/lib/ui";
import { site } from "@content/site";
import { siteUrl } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import Ticker from "@/components/sections/Ticker";
import Portrait from "@/components/sections/Portrait";
import StatsGrid from "@/components/sections/StatsGrid";
import SkillBars from "@/components/sections/SkillBars";
import TechOrbit from "@/components/sections/TechOrbit";
import ProjectCard from "@/components/sections/ProjectCard";
import PostCard from "@/components/sections/PostCard";
import ContactBand from "@/components/sections/ContactBand";
import Reveal from "@/components/ui/Reveal";
import { followerCount } from "@/lib/store";

export const dynamic = "force-dynamic";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  const locale = requireLocale(params.locale);

  const title =
    locale === "fa"
      ? "محمد انجول زاده | برنامه‌نویس و توسعه‌دهنده وب"
      : "Mohammad Anjoulzadeh | Programmer & Web Developer";

  return meta(locale, "", title, getDictionary(locale).meta.description);
}

export default async function HomePage({
  params,
}: {
  params: { locale: string };
}) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const stats = projectStats();
  const followers = await followerCount();
  const posts = getPosts(locale).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name.en,
    alternateName: site.name.fa,
    jobTitle: site.role.en,
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}/images/portrait.jpg`,
    sameAs: [
      site.socials.github,
      site.socials.linkedin,
      site.socials.telegram,
      site.socials.youtube,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero locale={locale} dict={dict} />
      <Ticker />

      {/* About */}
      <section
        id="about"
        className="mx-auto max-w-site px-6 pb-6 pt-12"
      >
        <Reveal>
          <div
            className={`${panel} flex flex-wrap items-center gap-11 bg-gradient-to-br from-surface to-panel p-9`}
          >
            <div className="flex min-w-0 flex-[0_1_420px] justify-center">
              <Portrait alt={site.name[locale]} />
            </div>

            <div className="flex min-w-0 flex-[1_1_360px] flex-col items-start gap-[18px]">
              <h2 className="flex items-center gap-3.5 font-display text-[34px] font-bold tracking-tight">
                {dict.about.title}
                <span
                  className="h-0.5 w-11 bg-gradient-to-r from-violet to-transparent"
                  aria-hidden="true"
                />
              </h2>

              <p className="max-w-[520px] text-soft">
                {dict.about.p1}
              </p>

              <p className="max-w-[520px] text-soft">
                {dict.about.p2}
              </p>

              <StatsGrid
                locale={locale}
                followers={followers}
                finished={stats.finished}
                inProgress={stats.inProgress}
                people={site.collaborators.map((c) => ({
                  name: c.name[locale],
                  initial: c.initial[locale],
                }))}
                labels={{
                  ...dict.stats,
                  follow: dict.common.follow,
                  following: dict.common.following,
                  live: dict.common.live,
                }}
              />

              <Link
                href={href(locale, "/about")}
                className={btnSmall}
              >
                {dict.about.more}
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="mx-auto max-w-site px-6 py-6"
      >
        <Reveal>
          <div
            className={`${panel} flex flex-wrap items-center gap-9 p-9`}
          >
            <div className="flex min-w-0 flex-[0_1_300px] flex-col items-start gap-3.5">
              <h2 className="font-display text-[34px] font-bold tracking-tight">
                {dict.skills.title}
              </h2>

              <p className="text-[15px] text-soft">
                {dict.skills.sub}
              </p>

              <div className="flex flex-wrap gap-3.5 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1 w-[18px] rounded bg-brand" />
                  {dict.skills.intermediate}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1 w-[18px] rounded bg-[#22d3ee]" />
                  {dict.skills.advanced}
                </span>
              </div>

              <Link
                href={href(locale, "/skills")}
                className={btnSmall}
              >
                {dict.skills.viewAll}
              </Link>

              <div className="mt-2 self-center">
                <TechOrbit />
              </div>
            </div>

            <div className="min-w-0 flex-[1_1_520px]">
              <SkillBars dict={dict.skills} />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-site px-6 py-6"
      >
        <Reveal>
          <div className="mb-[22px] flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-[34px] font-bold tracking-tight">
                {dict.projects.title}
              </h2>

              <p className="text-[15px] text-soft">
                {dict.projects.sub}
              </p>
            </div>

            <Link
              href={href(locale, "/projects")}
              className={btnSmall}
            >
              {dict.common.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
            {projects.slice(0, 3).map((p) => (
              <ProjectCard
                key={p.slug}
                project={p}
                locale={locale}
                dict={dict.projects}
              />
            ))}
          </div>
        </Reveal>
      </section>

      {/* Blog Articles */}
      <section
        id="blog"
        className="mx-auto max-w-site px-6 py-6"
      >
        <Reveal>
          <div className="mb-[22px] flex flex-wrap items-end justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-display text-[30px] font-bold tracking-tight">
                {dict.blog.title}
              </h2>

              <p className="text-[15px] text-soft">
                {dict.blog.sub}
              </p>
            </div>

            <Link
              href={href(locale, "/blog")}
              className={btnSmall}
            >
              {dict.common.viewAll}
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px]">
            {posts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                locale={locale}
                dateLabel={formatDate(post.date, locale)}
                minLabel={dict.common.minRead}
              />
            ))}
          </div>
        </Reveal>
      </section>

      <ContactBand locale={locale} dict={dict} />
    </>
  );
}