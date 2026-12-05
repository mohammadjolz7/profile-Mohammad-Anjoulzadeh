import type { Metadata } from "next";
import { getDictionary } from "@/i18n";
import { requireLocale, meta } from "@/lib/page";
import { site } from "@content/site";
import PageHeading from "@/components/ui/PageHeading";
import ContactForm from "@/components/pages/ContactForm";
import { MailIcon, PinIcon, SocialIcons } from "@/components/ui/Icons";
import { Astronaut } from "@/components/characters";

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale = requireLocale(params.locale);
  const d = getDictionary(locale);
  return meta(locale, "/contact", d.contact.pageTitle, d.contact.pageSub);
}

export default function ContactPage({ params }: { params: { locale: string } }) {
  const locale = requireLocale(params.locale);
  const dict = getDictionary(locale);
  const row = "flex items-center gap-3.5 rounded-2xl border border-line bg-bg/50 p-4";
  return (
    <>
      <PageHeading title={dict.contact.pageTitle} sub={dict.contact.pageSub} />
      <section className="mx-auto flex max-w-site flex-wrap items-start gap-8 px-6 pb-16 pt-4">
        <div className="min-w-0 flex-[1.3_1_420px]">
          <ContactForm locale={locale} dict={dict.contact} />
        </div>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-5 rounded-[28px] border border-line bg-panel p-7">
          <div dir="ltr" className="flex justify-center"><Astronaut size={130} className="float" /></div>
          <h2 className="font-display text-xl font-bold">{dict.contact.direct}</h2>
          <div className={row}>
            <span className="text-cyan"><MailIcon /></span>
            <div className="min-w-0">
              <p className="text-xs text-muted">{dict.contact.emailLabel}</p>
              <a href={`mailto:${site.email}`} dir="ltr" className="block truncate text-fg underline-offset-4 hover:underline">{site.email}</a>
            </div>
          </div>
          <div className={row}>
            <span className="text-cyan"><PinIcon /></span>
            <div>
              <p className="text-xs text-muted">{dict.contact.locationLabel}</p>
              <p>{site.location[locale]}</p>
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm text-muted">{dict.contact.social}</p>
            <SocialIcons />
          </div>
        </aside>
      </section>
    </>
  );
}
