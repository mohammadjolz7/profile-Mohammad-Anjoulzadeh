import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { projects } from "@/lib/content";
import { requireLocale, meta } from "@/lib/page";
import PageHeading from "@/components/ui/PageHeading";
import ProjectFilter from "@/components/pages/ProjectFilter";
import ContactBand from "@/components/sections/ContactBand";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/projects", d.projects.pageTitle, d.projects.pageSub);
}

export default function ProjectsPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHeading title={dict.projects.pageTitle} sub={dict.projects.pageSub} />
      <section className="mx-auto max-w-site px-6 py-4">
        <ProjectFilter projects={projects} locale={locale} dict={dict.projects} />
      </section>
      <ContactBand locale={locale} dict={dict} />
    </>
  );
}
