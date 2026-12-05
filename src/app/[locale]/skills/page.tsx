import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { requireLocale, meta } from "@/lib/page";
import { panel } from "@/lib/ui";
import { site } from "@content/site";
import PageHeading from "@/components/ui/PageHeading";
import SkillBars from "@/components/sections/SkillBars";
import TechOrbit from "@/components/sections/TechOrbit";
import ContactBand from "@/components/sections/ContactBand";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/skills", d.skills.title, d.skills.sub);
}

export default function SkillsPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const groups = ["design", "frontend", "mobile", "backend"] as const;

  return (
    <>
      <PageHeading title={dict.skills.title} sub={dict.skills.sub} />
      <section className="mx-auto flex max-w-site flex-wrap items-start gap-8 px-6 py-4">
        <div className="flex min-w-0 flex-[1_1_620px] flex-col gap-6">
          {groups.map((g) => {
            const skills = site.skills.filter((s) => s.group === g);
            if (!skills.length) return null;
            return (
              <div key={g} className={`${panel} p-7`}>
                <h2 className="mb-5 font-display text-xl font-bold">{dict.skills.groups[g]}</h2>
                <SkillBars dict={dict.skills} skills={skills} />
              </div>
            );
          })}
          <div className={`${panel} p-7`}>
            <h2 className="mb-4 font-display text-xl font-bold">{dict.skills.toolsTitle}</h2>
            <div className="flex flex-wrap gap-2.5">
              {site.tools.map((t) => (
                <span key={t} dir="ltr" className="rounded-full border border-line bg-bg/60 px-4 py-2 text-sm text-soft transition hover:border-cyan hover:text-fg">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_260px] justify-center lg:sticky lg:top-28">
          <TechOrbit />
        </div>
      </section>
      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
